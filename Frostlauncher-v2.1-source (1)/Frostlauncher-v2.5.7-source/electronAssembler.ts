import fs from 'node:fs';
import path from 'node:path';

export type PackageTarget = 'win-x64' | 'mac-arm64' | 'mac-x64';

export interface PackageSpec {
  label: string;
  filename: string;
  contentType: string;
}

export interface AssembledPackageInfo {
  path: string;
  sizeBytes: number;
  sha256: string;
}

export const PACKAGE_SPECS: Record<PackageTarget, PackageSpec> = {
  'win-x64': {
    label: 'Windows (x64)',
    filename: 'Frostlauncher-Setup-win-x64.exe',
    contentType: 'application/octet-stream',
  },
  'mac-arm64': {
    label: 'macOS (Apple Silicon)',
    filename: 'Frostlauncher-mac-arm64.zip',
    contentType: 'application/zip',
  },
  'mac-x64': {
    label: 'macOS (Intel)',
    filename: 'Frostlauncher-mac-x64.zip',
    contentType: 'application/zip',
  },
};

export function isOverlayAvailable(releaseDir: string): boolean {
  return fs.existsSync(path.join(releaseDir, 'app-overlay.zip'));
}

export function getOverlaySha256(_releaseDir: string): string {
  return '';
}

export function getCachedPackageInfo(
  _target: PackageTarget,
  _releaseDir: string
): AssembledPackageInfo | null {
  return null;
}

export async function ensureAssembledPackage(
  target: PackageTarget,
  _releaseDir: string
): Promise<AssembledPackageInfo> {
  throw new Error(`Electron overlay package unavailable for ${target}`);
}
