const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const outDir = process.env.DR_BACKUP_DIR || path.join(__dirname, 'backups');
const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
const file = path.join(outDir, `backup-${timestamp}.sql`);

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const db = process.env.DB;
const host = process.env.DB_HOST;
const port = process.env.DB_PORT || '5432';
const user = process.env.DB_USER;
const password = process.env.DB_PASSWORD;

if (!db || !host || !user || !password) {
  console.error('Missing DB env vars. Require DB, DB_HOST, DB_USER, DB_PASSWORD');
  process.exit(1);
}

console.log(`Creating backup: ${file}`);
const cmd = `pg_dump --format=plain --no-owner --no-privileges --host ${host} --port ${port} --username ${user} ${db} > "${file}"`;
execSync(cmd, {
  stdio: 'inherit',
  env: { ...process.env, PGPASSWORD: password },
});

console.log('Backup complete');
