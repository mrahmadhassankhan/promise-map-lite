# pmap-lite

Map, filter and stream over async work with a concurrency limit. Keeps order. Zero dependencies.

Zero dependencies. ESM, with TypeScript types. Node 18+.

```sh
npm install pmap-lite
```

## Usage

```js
import pmap, { pfilter, pstream } from "pmap-lite";

const pages = await pmap(urls, (u) => fetch(u).then((r) => r.text()), { concurrency: 5 });
const ok = await pfilter(items, async (x) => await check(x));
for await (const r of pstream(items, work, { concurrency: 3 })) console.log(r);   // as each finishes
await pmap(items, work, { stopOnError: false });   // run all, then throw one AggregateError
```

## License

MIT, by Ahmad Hassan Khan (Hassan AI Labs).
