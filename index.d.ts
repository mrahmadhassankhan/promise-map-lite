export interface PMapOptions { concurrency?: number; stopOnError?: boolean }
export function pmap<T, R>(items: Iterable<T>, fn: (item: T, index: number) => R | Promise<R>, opts?: PMapOptions): Promise<R[]>;
export function pforEach<T>(items: Iterable<T>, fn: (item: T, index: number) => any, opts?: PMapOptions): Promise<void>;
export function pfilter<T>(items: Iterable<T>, fn: (item: T, index: number) => boolean | Promise<boolean>, opts?: PMapOptions): Promise<T[]>;
export function pstream<T, R>(items: Iterable<T>, fn: (item: T, index: number) => R | Promise<R>, opts?: { concurrency?: number }): AsyncGenerator<R>;
export default pmap;
