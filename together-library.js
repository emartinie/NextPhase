// Load only books requested by this reader.
const cache = new Map();
export function bookText(book) {
  const slug = book.toLowerCase().replaceAll(' ', '');
  if (!cache.has(slug)) {
    cache.set(slug, fetch('./corpus/original66/' + slug + '.json')
      .then(async response => {
        if (!response.ok) throw Error('Original unavailable');
        return new Map(Object.entries(await response.json()));
      }).catch(error => { cache.delete(slug); throw error; }));
  }
  return cache.get(slug);
}
