const fs = require('fs').promises;
const path = require('path');

const DEFAULT_MAX_LINES = 300;
const { rootDir: ROOT_DIR, maxLines: MAX_LINES, failOnOver } = parseCliArgs(process.argv.slice(2));

const EXTENSIONS = new Set(['.ts', '.tsx', '.js', '.jsx']);
const IGNORE_DIRS = new Set(['node_modules', 'dist', 'build', '.git']);

function parseCliArgs(args) {
  let rootDir;
  let maxLines = DEFAULT_MAX_LINES;
  let failOnOver = false;

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--fail-on-over') {
      failOnOver = true;
      continue;
    }

    if (arg === '--max-lines') {
      const next = args[i + 1];
      if (next == null) {
        throw new Error('--max-lines flag requires a numeric value');
      }
      maxLines = parseMaxLines(next);
      i += 1;
      continue;
    }

    if (arg.startsWith('--max-lines=')) {
      maxLines = parseMaxLines(arg.slice('--max-lines='.length));
      continue;
    }

    if (arg.startsWith('--')) {
      throw new Error(`Unknown option: ${arg}`);
    }

    if (!rootDir) {
      rootDir = arg;
      continue;
    }

    throw new Error(`Unexpected argument: ${arg}`);
  }

  return {
    rootDir: rootDir || path.join(process.cwd(), 'src'),
    maxLines,
    failOnOver,
  };
}

function parseMaxLines(value) {
  const n = Number(value);
  if (!Number.isInteger(n) || n <= 0) {
    throw new Error(`Invalid --max-lines value: ${value}`);
  }
  return n;
}

async function walkDir(dir, results) {
  const entries = await fs.readdir(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      if (IGNORE_DIRS.has(entry.name)) continue;
      await walkDir(fullPath, results);
    } else {
      const ext = path.extname(entry.name);
      if (!EXTENSIONS.has(ext)) continue;

      const content = await fs.readFile(fullPath, 'utf8');
      const lines = content.split(/\r\n|\r|\n/).length;

      results.push({
        file: path.relative(process.cwd(), fullPath),
        lines,
      });
    }
  }
}

(async () => {
  try {
    const results = [];
    await walkDir(ROOT_DIR, results);

    if (!results.length) {
      console.log(`No matching files found under: ${ROOT_DIR}`);
      process.exit(0);
    }

    // Sort by line count, descending
    results.sort((a, b) => b.lines - a.lines);
    const overLimit = results.filter((r) => r.lines > MAX_LINES);

    console.log(`Files under ${ROOT_DIR} (sorted by line count):\n`);

    for (const r of results) {
      const mark = r.lines > MAX_LINES ? '  *' : '   ';
      console.log(
        `${r.lines.toString().padStart(5, ' ')} lines${mark}  ${r.file}`,
      );
    }

    console.log(
      `\n(*) Files marked with * are over ${MAX_LINES} lines and good candidates to split.`,
    );

    if (failOnOver && overLimit.length > 0) {
      console.error(
        `\nFile size rule failed: ${overLimit.length} file(s) exceed ${MAX_LINES} lines.`,
      );
      process.exit(1);
    }
  } catch (err) {
    console.error('Error while scanning files:', err);
    process.exit(1);
  }
})();
