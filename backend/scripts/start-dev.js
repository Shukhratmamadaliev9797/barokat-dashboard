#!/usr/bin/env node
const { spawn, spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const readline = require('readline');

const envFile = path.join(__dirname, '..', '.env');
const combinedEnv = { ...process.env };

if (fs.existsSync(envFile)) {
  const raw = fs.readFileSync(envFile, 'utf8');
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIndex = trimmed.indexOf('=');
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    const value = trimmed.slice(eqIndex + 1).trim();
    if (!key) continue;
    combinedEnv[key] = value;
  }
}

const baseUrl = combinedEnv.BASE_URL || 'http://localhost';
const serviceAliases = {
  'gateway-ms': 'gateway',
};

const services = {
  app: {
    name: 'app',
    description: 'Parent API',
    port: combinedEnv.PORT || '5000',
    args: ['nest', 'start', 'app', '--watch'],
  },

  'main-warehouse': {
    name: 'main-warehouse',
    description: 'Main warehouse service',
    port:
      combinedEnv.MAIN_WAREHOUSE_PORT || combinedEnv.OPERATIONS_PORT || '6004',
    args: ['nest', 'start', 'main-warehouse', '--watch'],
  },

  inspection: {
    name: 'inspection',
    description: 'Inspection service',
    port: combinedEnv.INSPECTION_PORT || combinedEnv.OPERATIONS_PORT || '6012',
    args: ['nest', 'start', 'inspection', '--watch'],
  },
  clients: {
    name: 'clients',
    description: 'Clients service',
    port:
      combinedEnv.CLIENTS_PORT ||
      combinedEnv.CLIENTS_SUPPLIERS_PORT ||
      combinedEnv.OPERATIONS_PORT ||
      '6005',
    args: ['nest', 'start', 'clients', '--watch'],
  },
  suppliers: {
    name: 'suppliers',
    description: 'Suppliers service',
    port: combinedEnv.SUPPLIERS_PORT || combinedEnv.OPERATIONS_PORT || '6013',
    args: ['nest', 'start', 'suppliers', '--watch'],
  },
  'online-shop': {
    name: 'online-shop',
    description: 'Online shop service',
    port: combinedEnv.ONLINE_SHOP_PORT || combinedEnv.OPERATIONS_PORT || '6011',
    args: ['nest', 'start', 'online-shop', '--watch'],
  },
  workers: {
    name: 'workers',
    description: 'Workers service',
    port: combinedEnv.WORKERS_PORT || combinedEnv.OPERATIONS_PORT || '6006',
    args: ['nest', 'start', 'workers', '--watch'],
  },
  branch: {
    name: 'branch',
    description: 'Branch service',
    port: combinedEnv.BRANCH_PORT || combinedEnv.OPERATIONS_PORT || '6010',
    args: ['nest', 'start', 'branch', '--watch'],
  },
  'branch-user': {
    name: 'branch-user',
    description: 'Branch user service',
    port: combinedEnv.BRANCH_USER_PORT || combinedEnv.OPERATIONS_PORT || '6014',
    args: ['nest', 'start', 'branch-user', '--watch'],
  },
  'branch-movements': {
    name: 'branch-movements',
    description: 'Branch movements service',
    port: combinedEnv.BRANCH_MOVEMENTS_PORT || '6015',
    args: ['nest', 'start', 'branch-movements', '--watch'],
  },
  'branch-inventory': {
    name: 'branch-inventory',
    description: 'Branch inventory service',
    port: combinedEnv.BRANCH_INVENTORY_PORT || '6017',
    args: ['nest', 'start', 'branch-inventory', '--watch'],
  },
  'branch-inspection': {
    name: 'branch-inspection',
    description: 'Branch inspection service',
    port: combinedEnv.BRANCH_INSPECTION_PORT || '6018',
    args: ['nest', 'start', 'branch-inspection', '--watch'],
  },
  pos: {
    name: 'pos',
    description: 'POS service',
    port: combinedEnv.POS_PORT || combinedEnv.OPERATIONS_PORT || '6008',
    args: ['nest', 'start', 'pos', '--watch'],
  },
  'branch-pos': {
    name: 'branch-pos',
    description: 'Branch POS service',
    port: combinedEnv.BRANCH_POS_PORT || '6016',
    args: ['nest', 'start', 'branch-pos', '--watch'],
  },
  'core-settings': {
    name: 'core-settings',
    description: 'Core settings service',
    port:
      combinedEnv.CORE_SETTINGS_PORT || combinedEnv.OPERATIONS_PORT || '6009',
    args: ['nest', 'start', 'core-settings', '--watch'],
  },
  gateway: {
    name: 'gateway',
    description: 'API gateway',
    port: combinedEnv.GATEWAY_PORT || '7000',
    args: ['nest', 'start', 'gateway', '--watch'],
  },
};

const requested = process.argv.slice(2).filter(Boolean);
const targets =
  requested.length > 0
    ? [
        ...new Set(
          requested
            .map((item) => item.toLowerCase())
            .map((key) => serviceAliases[key] || key)
            .filter((key) => services[key]),
        ),
      ]
    : Object.keys(services);

if (targets.length > 0 && !targets.includes('app')) {
  targets.unshift('app');
}

if (targets.length === 0) {
  console.error(
    `No matching services found for args: ${requested.join(
      ', ',
    )}. Available: ${Object.keys(services).join(', ')}`,
  );
  process.exit(1);
}

function getListeningPids(port) {
  const query = spawnSync('lsof', ['-tiTCP:' + port, '-sTCP:LISTEN'], {
    encoding: 'utf8',
  });
  const stdout = String(query.stdout || '').trim();
  if (!stdout) return [];
  return stdout
    .split(/\r?\n/)
    .map((value) => Number(value.trim()))
    .filter((value) => Number.isInteger(value) && value > 0);
}

function freeOccupiedTargetPorts() {
  const autoFree = String(combinedEnv.AUTO_FREE_DEV_PORTS ?? '1') !== '0';
  if (!autoFree) return;

  const occupied = new Map();
  for (const key of targets) {
    const svc = services[key];
    if (!svc?.port) continue;
    const port = Number(svc.port);
    if (!Number.isInteger(port) || port <= 0) continue;
    const pids = getListeningPids(port).filter((pid) => pid !== process.pid);
    if (pids.length > 0) {
      occupied.set(port, pids);
    }
  }

  if (occupied.size === 0) return;

  console.log('Detected occupied dev ports. Stopping old listeners...');
  for (const [port, pids] of occupied.entries()) {
    for (const pid of pids) {
      try {
        process.kill(pid, 'SIGKILL');
        console.log(`- freed port ${port} (killed pid ${pid})`);
      } catch (_) {
        // ignore stale pid / permission edge-cases
      }
    }
  }
}

freeOccupiedTargetPorts();

console.log('Launching backend services:');
for (const key of targets) {
  const svc = services[key];
  console.log(
    `- ${svc.description} (${svc.name}): ${baseUrl.replace(/\/+$/, '')}:${
      svc.port
    }`,
  );
}

const isWin = process.platform === 'win32';
const npxCmd = isWin ? 'npx.cmd' : 'npx';
const useShell = isWin;
const children = [];
const colors = [
  '\x1b[36m',
  '\x1b[32m',
  '\x1b[35m',
  '\x1b[33m',
  '\x1b[34m',
  '\x1b[92m',
  '\x1b[96m',
  '\x1b[95m',
];
const colorReset = '\x1b[0m';

function createPrefix(name, index) {
  const color = colors[index % colors.length];
  return `${color}[${name}]${colorReset}`;
}

function pipeWithPrefix(stream, prefix, writer, onLine) {
  const rl = readline.createInterface({ input: stream });
  rl.on('line', (line) => {
    writer(`${prefix} ${line}\n`);
    if (onLine) onLine(line);
  });
  return rl;
}

for (const [index, key] of targets.entries()) {
  const svc = services[key];
  const serviceEnv = { ...combinedEnv, PORT: String(svc.port) };
  const prefix = createPrefix(svc.name, index);
  const child = spawn(npxCmd, svc.args, {
    stdio: ['inherit', 'pipe', 'pipe'],
    env: serviceEnv,
    shell: useShell,
  });
  const stdoutReader = child.stdout
    ? pipeWithPrefix(
        child.stdout,
        prefix,
        process.stdout.write.bind(process.stdout),
        null,
      )
    : null;
  const stderrReader = child.stderr
    ? pipeWithPrefix(
        child.stderr,
        prefix,
        process.stderr.write.bind(process.stderr),
        null,
      )
    : null;
  children.push({
    name: svc.name,
    child,
    stdoutReader,
    stderrReader,
    prefix,
  });
  child.on('exit', (code) => {
    stdoutReader?.close();
    stderrReader?.close();
    console.log(`${prefix} exited with code ${code ?? 0}`);
  });
}

const shutdown = () => {
  console.log('\nShutting down services...');
  for (const { child } of children) {
    if (!child.killed) {
      child.kill('SIGINT');
    }
  }
  process.exit(0);
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
