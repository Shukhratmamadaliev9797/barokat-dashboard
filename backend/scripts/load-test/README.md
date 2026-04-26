# Load Testing Guide

This folder contains k6-based load tests and a lightweight performance budget check.

## Requirements
- `k6` must be installed locally.

## Quick Run
```bash
k6 run scripts/load-test/smoke.js
node scripts/load-test/check-budget.js
```

## Core Budgets
```bash
k6 run scripts/load-test/core.js
```

Optional env vars:
- `GATEWAY_URL` (default: http://localhost:7000/api)
- `ACCESS_TOKEN` (optional; enables /users check)

## Environment
Optional env vars:
- `BASE_URL` (default: http://localhost:5000)
- `BUDGET_P95_MS` (default: 500)
- `BUDGET_ERROR_RATE` (default: 0.01)
