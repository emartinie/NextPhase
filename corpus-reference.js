// A corpus address is independent of routes, menus, display labels and rooms.
// Never turn a received ID into a fetch path. Resolve against known corpus data.
export function corpusReference(id, position = {}) {
  if (typeof id !== 'string' || !/^[a-z0-9-]+(?:\/[a-z0-9-]+)*$/.test(id))
    throw new Error('Invalid corpus ID.');
  const entries = Object.entries(position);
  if (!entries.every(([key, value]) => /^[a-z][a-zA-Z0-9]*$/.test(key) &&
      (Number.isSafeInteger(value) && value > 0 ||
       typeof value === 'string' && /^[a-z0-9-]+$/.test(value))))
    throw new Error('Invalid corpus position.');
  return Object.freeze({ id, position: Object.freeze(Object.fromEntries(entries)) });
}

// Only the existing session protocol is restricted to chapter/verse references.
export function normalizePassage(value) {
  return value?.trim().replace(/\s+/g, ' ')
    .replace(/ (\d+):(\d+)\s*[-–—]\s*(\d+):(\d+)$/, (all, start, verse, end, last) =>
      start === end ? ' ' + start + ':' + verse + '–' + last : all);
}
