type CacheStoreLike = {
  reset?: () => Promise<void> | void;
  clear?: () => Promise<void> | void;
};

type CacheLike = {
  reset?: () => Promise<void> | void;
  clear?: () => Promise<void> | void;
  store?: CacheStoreLike;
};

export async function resetCache(cache: unknown): Promise<void> {
  const target = cache as CacheLike;
  if (target?.reset) {
    await target.reset();
    return;
  }
  if (target?.clear) {
    await target.clear();
    return;
  }
  if (target?.store?.reset) {
    await target.store.reset();
    return;
  }
  if (target?.store?.clear) {
    await target.store.clear();
  }
}
