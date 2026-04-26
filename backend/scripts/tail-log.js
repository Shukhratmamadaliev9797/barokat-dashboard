#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const logsRoot = path.join(__dirname, '..', '.logs', 'dev');

function listLogs() {
  if (!fs.existsSync(logsRoot)) {
    console.log('No logs directory yet. Run `npm run dev` first.');
    return;
  }
  const files = fs
    .readdirSync(logsRoot)
    .filter((file) => file.endsWith('.log'))
    .sort();
  if (files.length === 0) {
    console.log('No service logs found yet.');
    return;
  }
  console.log('Available service logs:');
  for (const file of files) {
    console.log(`- ${file.replace(/\.log$/, '')}`);
  }
}

const arg = process.argv[2];
if (!arg || arg === '--help' || arg === '-h') {
  console.log('Usage: node scripts/tail-log.js <service-name>');
  console.log('Example: node scripts/tail-log.js suppliers');
  console.log('Options: --list');
  process.exit(0);
}

if (arg === '--list') {
  listLogs();
  process.exit(0);
}

const logFilePath = path.join(logsRoot, `${arg}.log`);
if (!fs.existsSync(logFilePath)) {
  console.error(`Log file not found: ${logFilePath}`);
  console.error('Run `npm run logs:list` to see available logs.');
  process.exit(1);
}

const tail = spawn('tail', ['-n', '200', '-f', logFilePath], {
  stdio: 'inherit',
  shell: false,
});

tail.on('exit', (code) => process.exit(code ?? 0));
