const fs = require('fs');
const path = require('path');

const budgetP95 = Number(process.env.BUDGET_P95_MS || 500);
const budgetErrorRate = Number(process.env.BUDGET_ERROR_RATE || 0.01);
const reportPath =
  process.env.K6_JSON || path.join(__dirname, 'k6-report.json');

if (!fs.existsSync(reportPath)) {
  console.error(`k6 report not found: ${reportPath}`);
  process.exit(2);
}

const report = JSON.parse(fs.readFileSync(reportPath, 'utf8'));
const metrics = report.metrics || {};
const p95 = metrics.http_req_duration?.values?.['p(95)'] ?? null;
const errorRate = metrics.http_req_failed?.values?.rate ?? null;

if (p95 === null || errorRate === null) {
  console.error('k6 report missing expected metrics.');
  process.exit(2);
}

const p95Ok = p95 <= budgetP95;
const errorOk = errorRate <= budgetErrorRate;

if (!p95Ok || !errorOk) {
  console.error(
    `Performance budget failed. p95=${p95}ms (<=${budgetP95}), errorRate=${errorRate} (<=${budgetErrorRate})`,
  );
  process.exit(1);
}

console.log(
  `Performance budget OK. p95=${p95}ms, errorRate=${errorRate}`,
);
