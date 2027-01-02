// #399: node --test tools/foundrybundletest.mjs: the bundled cat is the locked Foundry cat (run node tools/build-foundry.mjs after an update).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { bundle } from './build-foundry.mjs';
test('src/foundry-cat.js is built from the locked src/realism-foundry-3d', async () => { assert.ok(readFileSync('src/foundry-cat.js', 'utf8') === await bundle()); });
