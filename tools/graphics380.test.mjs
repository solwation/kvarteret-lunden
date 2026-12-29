import test from 'node:test';
import assert from 'node:assert/strict';
import { claimContextReload, recentContextReload } from '../src/updates.js';

test('the recovery quality window and the automatic reload guard are independent', t => {
  const values = new Map();
  globalThis.sessionStorage = { getItem: k => values.get(k), setItem: (k,v) => values.set(k,v) };
  let now = 1000000;
  t.mock.method(Date, 'now', () => now);
  assert.equal(recentContextReload(), false);
  assert.equal(claimContextReload(), true);
  assert.deepEqual([...values.keys()], ['kvarteret-lunden.gl-reload-at']);
  now += 59999;
  assert.equal(claimContextReload(), false);
  now++;
  assert.equal(recentContextReload(60000), false);
  assert.equal(recentContextReload(), true);
  now += 540000;
  assert.equal(recentContextReload(), false);
  now = 900000;
  assert.equal(recentContextReload(), false);
  globalThis.sessionStorage = { getItem() { throw Error('private browsing'); } };
  assert.equal(recentContextReload(), false);
  delete globalThis.sessionStorage;
});

test('only Apple touch browsers get the recovery profile', async () => {
  globalThis.sessionStorage = { getItem: () => String(Date.now()) };
  for (const [userAgent,maxTouchPoints,apple,low] of [
    ['iPhone',5,true,true],['Macintosh',5,true,true],['Macintosh',0,false,false],['Android',5,false,true],
  ]) {
    Object.defineProperty(globalThis,'navigator',{configurable:true,value:{userAgent,maxTouchPoints}});
    const profile = await import('../src/lowmemory.js?' + userAgent + maxTouchPoints);
    assert.equal(profile.appleTouch, apple);
    assert.equal(profile.recoverGraphics, apple);
    assert.equal(profile.lowMemory, low);
  }
});
