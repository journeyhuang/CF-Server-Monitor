import test from 'node:test';
import assert from 'node:assert/strict';

import {
  getDisplayableIpAddress,
  getServerIpList,
  isPublicIpAvailable,
  isServerIpMasked,
  maskIpAddress,
  toggleServerIpMask
} from '../src/frontend/utils/ipDisplay.js';
import { handleServerAPI, handleServersAPI } from '../src/handlers/dashboard.js';
import { clearLatestMetricsCache, clearServerDetailCache, clearServersListCache } from '../src/utils/cache.js';

const normalizeSql = (sql) => String(sql).replace(/\s+/g, ' ').trim();

function createMockDb(server, metricsRow) {
  function prepare(sql) {
    const text = normalizeSql(sql);
    const statement = {
      args: [],
      bind(...values) {
        statement.args = values;
        return statement;
      },
      async first() {
        if (/^SELECT \* FROM servers WHERE id = \?$/.test(text)) {
          return server.id === statement.args[0] ? { ...server } : null;
        }
        if (/^SELECT \* FROM metrics_history WHERE id >= \? AND id <= \? ORDER BY id DESC LIMIT 1$/.test(text)) {
          return { ...metricsRow };
        }
        return null;
      },
      async all() {
        if (/^SELECT \* FROM servers ORDER BY sort_order ASC$/.test(text)) {
          return { results: [{ ...server }] };
        }
        return { results: [] };
      },
      async run() {
        return { success: true };
      }
    };
    return statement;
  }

  return {
    prepare,
    async batch(statements) {
      return statements.map(() => ({ results: [{ ...metricsRow }] }));
    }
  };
}

test('ipDisplay extracts displayable IPv4 and IPv6 addresses and ignores placeholders', () => {
  assert.equal(isPublicIpAvailable('203.0.113.10'), true);
  assert.equal(isPublicIpAvailable('1'), true);
  assert.equal(isPublicIpAvailable('0'), false);
  assert.equal(isPublicIpAvailable('false'), false);
  assert.equal(isPublicIpAvailable(''), false);

  assert.equal(getDisplayableIpAddress('203.0.113.10'), '203.0.113.10');
  assert.equal(getDisplayableIpAddress('1'), '');
  assert.equal(getDisplayableIpAddress('0'), '');

  assert.deepEqual(
    getServerIpList({ ip_v4: '203.0.113.10', ip_v6: '2001:db8:85a3::1' }),
    [
      { field: 'ip_v4', family: 'v4', address: '203.0.113.10' },
      { field: 'ip_v6', family: 'v6', address: '2001:db8:85a3::1' }
    ]
  );
  assert.deepEqual(getServerIpList({ ip_v4: '0', ip_v6: '1' }), []);
});

test('maskIpAddress partially masks IPv4 and IPv6 addresses', () => {
  assert.equal(maskIpAddress('203.0.113.45'), '203.0.*.*');
  assert.equal(maskIpAddress('1.2.3.4'), '1.2.*.*');
  assert.equal(maskIpAddress('2001:db8:85a3::8a2e:370:7334'), '2001:db8:*:*');
  assert.equal(maskIpAddress('240e:3b0:1234:5678:9abc:def0:1111:2222'), '240e:3b0:*:*');
  assert.equal(maskIpAddress('::1'), '::*');
  assert.equal(maskIpAddress('fe80::'), 'fe80::*');
  assert.equal(maskIpAddress('::ffff:198.51.100.7'), '::ffff:198.51.*.*');
});

test('server IP mask state defaults to full display and toggles cleanly', () => {
  const id = 'srv-toggle-test';
  assert.equal(isServerIpMasked(id), false);
  assert.equal(toggleServerIpMask(id), true);
  assert.equal(isServerIpMasked(id), true);
  assert.equal(toggleServerIpMask(id), false);
  assert.equal(isServerIpMasked(id), false);
});

test('dashboard APIs expose full server IPv4 and IPv6 addresses', async () => {
  clearServersListCache();
  clearServerDetailCache();
  clearLatestMetricsCache();

  const now = Date.now();
  const server = {
    id: 'srv-ip-1',
    name: 'Tokyo-1',
    server_group: 'Default',
    region: 'JP',
    interface: 'eth0',
    sort_order: 0,
    history_partition_id: 1,
    timestamp: 0,
    traffic_limit: 0,
    reset_day: 1,
    collect_interval: 1,
    report_interval: 60,
    ping_mode: 'tcp',
    is_hidden: 0
  };
  const metricsRow = {
    id: 1,
    server_id: 'srv-ip-1',
    timestamp: now,
    cpu: 12.5,
    ip_v4: '198.51.100.25',
    ip_v6: '2001:db8:abcd::88'
  };

  const env = { DB: createMockDb(server, metricsRow) };
  const sys = { is_public: 'true', show_three_net_details: 'false' };

  const listRes = await handleServersAPI(new Request('https://example.com/api/servers'), env, sys);
  assert.equal(listRes.status, 200);
  const listBody = await listRes.json();
  assert.equal(listBody.servers[0].ip_v4, '198.51.100.25');
  assert.equal(listBody.servers[0].ip_v6, '2001:db8:abcd::88');

  const detailRes = await handleServerAPI(new Request('https://example.com/api/server?id=srv-ip-1'), env, sys);
  assert.equal(detailRes.status, 200);
  const detailBody = await detailRes.json();
  assert.equal(detailBody.ip_v4, '198.51.100.25');
  assert.equal(detailBody.ip_v6, '2001:db8:abcd::88');
});
