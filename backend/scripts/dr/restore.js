const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const file = process.env.DR_BACKUP_FILE;
if (!file || !fs.existsSync(file)) {
  console.error('Set DR_BACKUP_FILE to a valid backup .sql file');
  process.exit(1);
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

console.log(`Restoring from: ${file}`);
const cmd = `psql --host ${host} --port ${port} --username ${user} --dbname ${db} -f "${file}"`;
execSync(cmd, {
  stdio: 'inherit',
  env: { ...process.env, PGPASSWORD: password },
});

console.log('Restore complete');
