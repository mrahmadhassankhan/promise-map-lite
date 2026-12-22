import test from 'node:test'; import assert from 'node:assert/strict'; import pmap, { pfilter, pstream, pforEach } from '../index.js';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
test('order kept', async () => assert.deepEqual(await pmap([30, 5, 15], async (x) => { await wait(x); return x * 2; }, { concurrency: 3 }), [60, 10, 30]));
test('concurrency cap', async () => { let cur = 0, max = 0; await pmap(Array(10).fill(0), async () => { cur++; max = Math.max(max, cur); await wait(5); cur--; }, { concurrency: 3 }); assert.equal(max, 3); });
test('stops on error', async () => { let ran = 0; await assert.rejects(pmap([1, 2, 3, 4, 5, 6], async (x) => { ran++; await wait(2); if (x === 2) throw new Error('boom'); }, { concurrency: 1 }), /boom/); assert.ok(ran < 6); });
test('collect errors', async () => { try { await pmap([1, 2, 3], async (x) => { if (x === 2) throw new Error('b'); return x; }, { stopOnError: false }); assert.fail(); } catch (e) { assert.equal(e.failures.length, 1); assert.deepEqual(e.results, [1, undefined, 3]); } });
test('filter', async () => assert.deepEqual(await pfilter([1, 2, 3, 4], async (x) => x % 2 === 0), [2, 4]));
test('stream yields as finished', async () => { const got = []; for await (const v of pstream([30, 1, 10], async (x) => { await wait(x); return x; }, { concurrency: 3 })) got.push(v); assert.deepEqual(got, [1, 10, 30]); });
test('empty + forEach', async () => { assert.deepEqual(await pmap([], async (x) => x), []); await pforEach([1], async () => {}); });
