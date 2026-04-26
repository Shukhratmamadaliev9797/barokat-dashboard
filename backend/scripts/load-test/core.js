import http from 'k6/http';
import { check, sleep } from 'k6';

const gatewayBase = __ENV.GATEWAY_URL || 'http://localhost:7000/api';
const token = __ENV.ACCESS_TOKEN || '';

export const options = {
  vus: 25,
  duration: '60s',
  thresholds: {
    http_req_failed: ['rate<0.01'],
    'http_req_duration{endpoint:gateway_health}': ['p(95)<300'],
    'http_req_duration{endpoint:gateway_ready}': ['p(95)<300'],
    'http_req_duration{endpoint:users_list}': ['p(95)<800'],
  },
};

export default function () {
  const health = http.get(`${gatewayBase}/health`, {
    tags: { endpoint: 'gateway_health' },
  });
  check(health, { 'gateway health 200': (r) => r.status === 200 });

  const ready = http.get(`${gatewayBase}/ready`, {
    tags: { endpoint: 'gateway_ready' },
  });
  check(ready, { 'gateway ready 200': (r) => r.status === 200 });

  if (token) {
    const users = http.get(`${gatewayBase}/users`, {
      headers: { Authorization: `Bearer ${token}` },
      tags: { endpoint: 'users_list' },
    });
    check(users, { 'users list 200': (r) => r.status === 200 });
  }

  sleep(1);
}
