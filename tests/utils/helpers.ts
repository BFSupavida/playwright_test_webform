import fs from 'fs';
import path from 'path';

/**
 * Ensures the screenshots output directory exists before writing.
 */
export function ensureScreenshotDir(): void {
  const dir = path.join(process.cwd(), 'test-results', 'screenshots');
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

/**
 * Returns the absolute path to a file inside tests/data/.
 */
export function dataPath(filename: string): string {
  return path.join(__dirname, '..', 'data', filename);
}
