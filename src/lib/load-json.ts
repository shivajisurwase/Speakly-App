/** Loads a static JSON file once and keeps it. A failed load is forgotten, so the next call tries again. */
export function lazyJson<T>(url: string): () => Promise<T> {
  let pending: Promise<T> | undefined;
  return () => {
    pending ??= fetch(url).then((response) => {
      if (!response.ok) throw new Error(`${url} answered ${response.status}`);
      return response.json() as Promise<T>;
    });
    pending.catch(() => (pending = undefined));
    return pending;
  };
}
