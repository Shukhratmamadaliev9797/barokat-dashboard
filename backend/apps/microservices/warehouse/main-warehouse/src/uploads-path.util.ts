import { existsSync } from 'fs';
import { resolve } from 'path';

function hasUploadsContent(pathValue: string): boolean {
  if (!existsSync(pathValue)) return false;
  // If books folder exists, this is definitely the shared uploads root.
  if (existsSync(resolve(pathValue, 'books'))) return true;
  // Fallback: keep directory if it exists; app can still create subfolders.
  return true;
}

export function resolveUploadsRoot(): string {
  const customRoot = process.env.UPLOADS_ROOT_DIR?.trim();
  if (customRoot) {
    const absoluteCustomRoot = resolve(customRoot);
    if (hasUploadsContent(absoluteCustomRoot)) return absoluteCustomRoot;
  }

  const candidates = [
    resolve(process.cwd(), '..', 'uploads'),
    resolve(process.cwd(), '..', '..', 'uploads'),
    resolve(process.cwd(), '..', '..', '..', 'uploads'),
    resolve(process.cwd(), '..', '..', '..', '..', 'uploads'),
    resolve(process.cwd(), 'uploads'),
  ];

  const found = candidates.find((candidate) => hasUploadsContent(candidate));
  if (found) return found;

  // Last-resort backward-compatible fallback.
  return resolve(process.cwd(), '..', 'uploads');
}
