import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Award, MousePointerClick, RotateCcw, Timer, Trophy, Zap } from 'lucide-react';
import { playGameSound } from './gameSound';

const DURATIONS = [1, 5, 10, 30, 60, 100] as const;
type DurationSec = (typeof DURATIONS)[number];

interface CpsRank {
  title: string;
  emoji: string;
  desc: string;
  color: string;
}

function getCpsRank(cps: number): CpsRank {
  if (cps >= 16) {
    return { title: '神ハンド', emoji: '👑', desc: '人間離れの超高速連打！ドラッグ/バタフライ級の領域です。', color: 'text-amber-300 border-amber-400/50 bg-amber-500/15' };
  }
  if (cps >= 12) {
    return { title: 'チーター', emoji: '🐆', desc: 'PvP上位勢レベルの圧倒的スピード！コンボが止められません。', color: 'text-cyan-300 border-cyan-400/50 bg-cyan-500/15' };
  }
  if (cps >= 9) {
    return { title: '鷹（ホーク）', emoji: '🦅', desc: 'かなり速い反射と連打力！ジッタークリックも余裕のペースです。', color: 'text-emerald-300 border-emerald-400/50 bg-emerald-500/15' };
  }
  if (cps >= 6.5) {
    return { title: 'ウサギ', emoji: '🐇', desc: '平均以上のナイススピード！ PvPでも十分戦える連打力です。', color: 'text-sky-300 border-sky-400/50 bg-sky-500/15' };
  }
  if (cps >= 4) {
    return { title: 'リス', emoji: '🐿️', desc: '標準的なクリック速度。リズムよく指を弾くとさらに伸びます！', color: 'text-indigo-200 border-indigo-400/40 bg-indigo-500/15' };
  }
  return { title: 'カメ', emoji: '🐢', desc: 'まずはリラックスして！もう一回挑戦して記録を更新しよう。', color: 'text-slate-200 border-white/20 bg-white/8' };
}

const STORAGE_KEY = 'frostlauncher:cps-best-v1';

interface Ripple {
  id: number;
  x: number;
  y: number;
}

export const CpsTestGame: React.FC = () => {
  const [duration, setDuration] = useState<DurationSec>(5);
  const [inputMode, setInputMode] = useState<'click' | 'space'>('click');
  const [phase, setPhase] = useState<'idle' | 'running' | 'done'>('idle');
  const [clicks, setClicks] = useState(0);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [peakCps, setPeakCps] = useState(0);
  const [history, setHistory] = useState<number[]>([]);
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const [bestMap, setBestMap] = useState<Record<string, number>>(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {};
    } catch {
      return {};
    }
  });

  const startTimeRef = useRef<number>(0);
  const clicksRef = useRef<number>(0);
  const peakRef = useRef<number>(0);
  const clickTimestampsRef = useRef<number[]>([]);
  const rippleIdRef = useRef<number>(0);
  const phaseRef = useRef<'idle' | 'running' | 'done'>('idle');
  const durationRef = useRef<DurationSec>(duration);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    durationRef.current = duration;
  }, [duration]);

  const finishRun = useCallback((finalClicks: number, dur: DurationSec) => {
    const finalCps = Number((finalClicks / dur).toFixed(2));
    setPhase('done');
    phaseRef.current = 'done';
    setElapsedMs(dur * 1000);
    setClicks(finalClicks);

    // Build per-second buckets for chart
    const buckets: number[] = [];
    const maxBuckets = Math.min(dur, 20);
    const bucketMs = (dur * 1000) / maxBuckets;
    const t0 = startTimeRef.current;
    for (let i = 0; i < maxBuckets; i++) buckets.push(0);
    for (const ts of clickTimestampsRef.current) {
      const idx = Math.min(maxBuckets - 1, Math.max(0, Math.floor((ts - t0) / bucketMs)));
      buckets[idx] += 1;
    }
    const perSec = buckets.map((cnt) => Number((cnt / (bucketMs / 1000)).toFixed(1)));
    setHistory(perSec);

    const key = `${inputMode}:${dur}`;
    setBestMap((prev) => {
      if ((prev[key] || 0) >= finalCps) return prev;
      const next = { ...prev, [key]: finalCps };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
    playGameSound('match');
  }, [inputMode]);

  useEffect(() => {
    if (phase !== 'running') return;
    const id = window.setInterval(() => {
      const now = performance.now();
      const el = now - startTimeRef.current;
      const limitMs = durationRef.current * 1000;
      if (el >= limitMs) {
        window.clearInterval(id);
        finishRun(clicksRef.current, durationRef.current);
        return;
      }
      setElapsedMs(el);
      // Compute rolling 1-second peak CPS
      const cutoff = now - 1000;
      let recent = 0;
      const list = clickTimestampsRef.current;
      for (let i = list.length - 1; i >= 0; i--) {
        if (list[i] >= cutoff) recent++;
        else break;
      }
      if (recent > peakRef.current) {
        peakRef.current = recent;
        setPeakCps(recent);
      }
    }, 50);
    return () => window.clearInterval(id);
  }, [phase, finishRun]);

  const reset = useCallback(() => {
    setPhase('idle');
    phaseRef.current = 'idle';
    setClicks(0);
    clicksRef.current = 0;
    setElapsedMs(0);
    setPeakCps(0);
    peakRef.current = 0;
    setHistory([]);
    clickTimestampsRef.current = [];
  }, []);

  const registerHit = useCallback((clientX?: number, clientY?: number, rect?: DOMRect) => {
    if (phaseRef.current === 'done') return;
    const now = performance.now();
    if (phaseRef.current === 'idle') {
      startTimeRef.current = now;
      clicksRef.current = 0;
      peakRef.current = 0;
      clickTimestampsRef.current = [];
      setHistory([]);
      setPeakCps(0);
      setElapsedMs(0);
      setPhase('running');
      phaseRef.current = 'running';
    }
    const nextClicks = clicksRef.current + 1;
    clicksRef.current = nextClicks;
    clickTimestampsRef.current.push(now);
    setClicks(nextClicks);

    if (clientX !== undefined && clientY !== undefined && rect) {
      const id = ++rippleIdRef.current;
      const x = Math.max(0, Math.min(rect.width, clientX - rect.left));
      const y = Math.max(0, Math.min(rect.height, clientY - rect.top));
      setRipples((prev) => [...prev.slice(-6), { id, x, y }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 280);
    }
  }, []);

  useEffect(() => {
    if (inputMode !== 'space') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' && !e.repeat) {
        e.preventDefault();
        registerHit();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [inputMode, registerHit]);

  const remainingSec = Math.max(0, duration - elapsedMs / 1000);
  const progressPct = Math.min(100, (elapsedMs / (duration * 1000)) * 100);
  const liveCps =
    phase === 'done'
      ? clicks / duration
      : elapsedMs > 120
      ? clicks / (elapsedMs / 1000)
      : clicks;
  const bestKey = `${inputMode}:${duration}`;
  const bestCps = bestMap[bestKey] || 0;
  const rank = useMemo(() => getCpsRank(clicks / duration), [clicks, duration]);
  const maxChartVal = Math.max(1, ...history);

  return (
    <div className="w-full max-w-[680px] mx-auto space-y-4">
      {/* Header Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-400/35 flex items-center justify-center">
            <MousePointerClick className="w-4 h-4 text-cyan-300" />
          </span>
          <div>
            <h2 className="text-base font-black text-white leading-tight">CPS測定（クリック速度テスト）</h2>
            <p className="text-[11px] text-[#9AA4B4]">1秒間の連打速度を測定し、動物ランク＆グラフで記録します。</p>
          </div>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-xl bg-frost-bg border border-[var(--frost-border)]">
          <button
            type="button"
            onClick={() => { setInputMode('click'); reset(); }}
            className={`h-8 px-3 rounded-lg text-xs font-bold transition-colors ${
              inputMode === 'click' ? 'bg-frost-surface-elevated text-white' : 'text-[#9AA4B4] hover:text-white'
            }`}
          >
            クリック
          </button>
          <button
            type="button"
            onClick={() => { setInputMode('space'); reset(); }}
            className={`h-8 px-3 rounded-lg text-xs font-bold transition-colors ${
              inputMode === 'space' ? 'bg-frost-surface-elevated text-white' : 'text-[#9AA4B4] hover:text-white'
            }`}
          >
            スペースキー
          </button>
        </div>
      </div>

      {/* Duration Picker */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
        {DURATIONS.map((sec) => {
          const active = duration === sec;
          const b = bestMap[`${inputMode}:${sec}`];
          return (
            <button
              key={sec}
              type="button"
              onClick={() => { setDuration(sec); reset(); }}
              className={`py-2 px-2 rounded-xl border text-center transition-colors ${
                active
                  ? 'bg-cyan-500/20 border-cyan-400 text-white'
                  : 'bg-frost-bg border-[var(--frost-border)] text-[#9AA4B4] hover:text-white hover:border-white/25'
              }`}
            >
              <div className="text-xs font-black tabular-nums">{sec}秒</div>
              <div className="text-[10px] text-[#7D91AA] tabular-nums">
                {b ? `${b.toFixed(1)}` : '---'}
              </div>
            </button>
          );
        })}
      </div>

      {/* Live KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="rounded-xl bg-frost-bg border border-[var(--frost-border)] p-3 text-center">
          <div className="text-[10px] text-[#9AA4B4] flex items-center justify-center gap-1">
            <Timer className="w-3 h-3 text-cyan-300" />
            残り時間
          </div>
          <div className="text-xl font-black text-white tabular-nums mt-0.5">
            {remainingSec.toFixed(2)}s
          </div>
        </div>
        <div className="rounded-xl bg-frost-bg border border-[var(--frost-border)] p-3 text-center">
          <div className="text-[10px] text-[#9AA4B4] flex items-center justify-center gap-1">
            <MousePointerClick className="w-3 h-3 text-sky-300" />
            合計クリック
          </div>
          <div className="text-xl font-black text-white tabular-nums mt-0.5">{clicks}</div>
        </div>
        <div className="rounded-xl bg-frost-bg border border-[var(--frost-border)] p-3 text-center">
          <div className="text-[10px] text-[#9AA4B4] flex items-center justify-center gap-1">
            <Zap className="w-3 h-3 text-amber-300" />
            {phase === 'done' ? '平均 CPS' : '現在 CPS'}
          </div>
          <div className="text-xl font-black text-cyan-300 tabular-nums mt-0.5">
            {liveCps.toFixed(2)}
          </div>
        </div>
        <div className="rounded-xl bg-frost-bg border border-[var(--frost-border)] p-3 text-center">
          <div className="text-[10px] text-[#9AA4B4] flex items-center justify-center gap-1">
            <Trophy className="w-3 h-3 text-emerald-300" />
            最高記録
          </div>
          <div className="text-xl font-black text-emerald-300 tabular-nums mt-0.5">
            {bestCps > 0 ? bestCps.toFixed(2) : '0.00'}
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2 rounded-full bg-white/8 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-[width] duration-75"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Click Pad */}
      <div
        role="button"
        tabIndex={0}
        onMouseDown={(e) => {
          if (inputMode !== 'click') return;
          e.preventDefault();
          const rect = e.currentTarget.getBoundingClientRect();
          registerHit(e.clientX, e.clientY, rect);
        }}
        onContextMenu={(e) => e.preventDefault()}
        className={`relative w-full h-[210px] rounded-2xl border-2 select-none overflow-hidden flex flex-col items-center justify-center gap-2 transition-colors cursor-pointer ${
          phase === 'running'
            ? 'bg-[#0e1e30] border-cyan-400/70'
            : phase === 'done'
            ? 'bg-[#101826] border-emerald-400/50'
            : 'bg-[#0c1422] border-[var(--frost-border-strong)] hover:border-cyan-400/60'
        }`}
      >
        {ripples.map((r) => (
          <span
            key={r.id}
            style={{ left: r.x, top: r.y }}
            className="pointer-events-none absolute w-14 h-14 -ml-7 -mt-7 rounded-full border-2 border-cyan-300/70 bg-cyan-400/15"
          />
        ))}

        {phase === 'idle' && (
          <>
            <div className="text-xl sm:text-2xl font-black text-white">
              {inputMode === 'space' ? 'スペースキーを押してスタート！' : 'ここをクリックしてスタート！'}
            </div>
            <div className="text-xs text-[#9AA4B4]">
              {duration}秒間の{inputMode === 'space' ? 'スペース連打' : '左右クリック連打'}を測定します
            </div>
          </>
        )}

        {phase === 'running' && (
          <>
            <div className="text-5xl font-black text-cyan-300 tabular-nums">{clicks}</div>
            <div className="text-xs font-bold text-white/80 tabular-nums">
              {liveCps.toFixed(1)} CPS · 瞬間最大 {peakCps} CPS
            </div>
          </>
        )}

        {phase === 'done' && (
          <div className="text-center space-y-2 px-4 z-10">
            <div className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full border text-sm font-black ${rank.color}`}>
              <span>{rank.emoji}</span>
              <span>{rank.title}</span>
            </div>
            <div className="text-4xl font-black text-white tabular-nums">
              {(clicks / duration).toFixed(2)} <span className="text-lg text-cyan-300">CPS</span>
            </div>
            <div className="text-xs text-[#C5CEDD]">{rank.desc}</div>
          </div>
        )}
      </div>

      {/* Results Chart + Reset */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-[#9AA4B4]">
          <Award className="w-4 h-4 text-amber-300 shrink-0" />
          <span>
            {phase === 'done'
              ? `合計 ${clicks} 回 / ${duration}秒 · 瞬間最大 ${peakCps} CPS`
              : `計測中または待機中 · ベスト ${bestCps.toFixed(2)} CPS`}
          </span>
        </div>
        <button
          type="button"
          onClick={reset}
          className="h-9 px-4 rounded-xl frost-primary-btn text-xs font-bold inline-flex items-center gap-1.5"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{phase === 'done' ? 'もう一度測定' : 'リセット'}</span>
        </button>
      </div>

      {phase === 'done' && history.length > 0 && (
        <div className="rounded-xl bg-frost-bg border border-[var(--frost-border)] p-3.5 space-y-2">
          <div className="text-[11px] font-bold text-[#C5CEDD]">スピード推移（CPS）</div>
          <div className="h-24 flex items-end gap-1">
            {history.map((val, i) => {
              const pct = Math.max(8, (val / maxChartVal) * 100);
              return (
                <div
                  key={i}
                  className="flex-1 flex flex-col items-center justify-end h-full gap-1"
                  title={`${val} CPS`}
                >
                  <div
                    className="w-full rounded-t bg-gradient-to-t from-blue-600 to-cyan-300"
                    style={{ height: `${pct}%` }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
