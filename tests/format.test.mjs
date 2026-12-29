// Pass 83: one formatter for Results and Regions, including the 1,000 g boundary.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as format from '../site/app/format.js';
import * as explorer from '../site/app/explorer-format.js';

const VALUES = [0, 1, 12.34, 999, 999.9, 1000, 1000.01, 1001, 1234.56, 100000, 1000000];

test('format.js and explorer-format.js agree on sig and unitFor at the 1,000 g boundary and above', () => {
  for (const value of VALUES) {
    assert.equal(explorer.sig(value), format.sig(value), `sig ${value}`);
    assert.deepEqual(explorer.unitFor('co2', value), format.unitFor('co2', value), `unitFor co2 ${value}`);
    assert.equal(explorer.unitFor('co2', value).unit, 'g', `CO2 stays in g at ${value}`);
    assert.equal(format.unitFor('co2', value).factor, 1, `CO2 factor stays 1 at ${value}`);
    const range = format.fmtRange({ low: value, mid: value, high: value }, 'co2');
    assert.equal(range.mid, `${explorer.sig(value, 3)} g`, `fmtRange mid ${value}`);
    assert.equal(range.unit, explorer.unitFor('co2', value).unit, `fmtRange unit ${value}`);
  }
  assert.equal(format.fmtRange({ low: 411, mid: 1030, high: 2637 }, 'co2').mid, '1,030 g');
  assert.equal(explorer.sig(1030), format.sig(1030));
  assert.equal(explorer.sig(1500), '1,500');
  assert.equal(explorer.unitFor('co2', 1500).unit, 'g');
});

test('format.js and explorer-format.js agree on escaping and other units', () => {
  const sample = `<a href="x">A & 'B'</a>`;
  assert.equal(explorer.esc(sample), format.esc(sample));
  assert.equal(explorer.esc(sample), '&lt;a href=&quot;x&quot;&gt;A &amp; &#39;B&#39;&lt;/a&gt;');
  for (const kind of ['water', 'energy', 'unknown']) {
    for (const value of [0, 0.5, 1, 1000]) {
      assert.deepEqual(explorer.unitFor(kind, value), format.unitFor(kind, value), `${kind} ${value}`);
    }
  }
});
