// Map/forEach/filter over async work with a concurrency limit. Results keep input order.
export async function pmap(items, fn, { concurrency = 5, stopOnError = true } = {}) {
  const list = Array.from(items); const out = new Array(list.length); let i = 0, failed = false; const errors = [];
  const worker = async () => { while (i < list.length && !(failed && stopOnError)) { const idx = i++; try { out[idx] = await fn(list[idx], idx); } catch (e) { if (stopOnError) { failed = true; throw e; } errors.push({ index: idx, error: e }); out[idx] = undefined; } } };
  const n = Math.max(1, Math.min(concurrency, list.length || 1));
  await Promise.all(Array.from({ length: n }, worker));
  if (errors.length) { const err = new AggregateError(errors.map((e) => e.error), `pmap-lite: ${errors.length} task(s) failed`); err.results = out; err.failures = errors; throw err; }
  return out;
}
export const pforEach = async (items, fn, o) => { await pmap(items, fn, o); };
export async function pfilter(items, fn, o) { const list = Array.from(items); const keep = await pmap(list, fn, o); return list.filter((_, i) => keep[i]); }
export async function* pstream(items, fn, { concurrency = 5 } = {}) {
  const list = Array.from(items); const running = new Map(); let i = 0;
  const launch = () => { while (running.size < concurrency && i < list.length) { const idx = i++; const p = Promise.resolve(fn(list[idx], idx)).then((value) => ({ idx, value })); running.set(idx, p); } };
  launch();
  while (running.size) { const { idx, value } = await Promise.race(running.values()); running.delete(idx); yield value; launch(); }
}
export default pmap;
