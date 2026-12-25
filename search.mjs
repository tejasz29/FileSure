const suffixes = new Set(['private', 'limited', 'llp']);
const collator = new Intl.Collator('en-IN', { numeric: true });
export const MAX_QUERY = 160;

export function normalize(value) {
  return value.normalize('NFKD').toLowerCase()
    .replace(/\p{M}/gu, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\bpvt\b/g, 'private')
    .replace(/\bltd\b/g, 'limited');
}

function nameIndex(value) {
  const full = normalize(value);
  const words = full.split(' ').filter(Boolean);
  const core = words.filter(word => !suffixes.has(word));
  return { full, words, core, compactCore: core.join(''), compact: full.replaceAll(' ', '') };
}

// Optimal string alignment counts an adjacent transposition as one edit.
function distance(a, b) {
  let previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  let beforePrevious = previous;
  for (let i = 1; i <= a.length; i += 1) {
    const row = [i];
    for (let j = 1; j <= b.length; j += 1) {
      row[j] = Math.min(row[j - 1] + 1, previous[j] + 1, previous[j - 1] + Number(a[i - 1] !== b[j - 1]));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        row[j] = Math.min(row[j], beforePrevious[j - 2] + 1);
      }
    }
    beforePrevious = previous;
    previous = row;
  }
  return previous[b.length];
}

function tokenScore(query, word) {
  if (word === query) return 0;
  if (query.length >= 2 && word.startsWith(query)) return 0.45;
  if (query.length >= 4 && word.includes(query)) return 0.75;
  const edits = query.length >= 8 ? 2 : query.length >= 4 ? 1 : 0;
  if (edits && Math.abs(query.length - word.length) <= edits) {
    const change = distance(query, word);
    if (change <= edits) return 1.5 + change / query.length;
  }
  return Infinity;
}

function nameScore(query, name) {
  if (!name.full) return Infinity;
  if (query.full === name.full) return 0;
  if (query.compact === name.compact) return 0.05;
  if (query.compactCore === name.compactCore && query.core.length && query.core.length === query.words.length) return 0.2;
  if (name.full.startsWith(query.full)) return 0.6;
  if (query.compact.length >= 4 && name.compact.startsWith(query.compact)) return 0.8;
  const scores = query.words.map(token => Math.min(...name.words.map(word => tokenScore(token, word))));
  const average = scores.reduce((sum, score) => sum + score, 0) / scores.length;
  return 1 + average + Math.abs(query.words.length - name.words.length) * 0.015;
}

const numberKey = value => value.toUpperCase().replace(/[^A-Z0-9]/g, '');

export function createIndex(companies) {
  return companies.map(company => ({
    company,
    current: nameIndex(company.name),
    former: nameIndex(company.old_name),
    number: numberKey(company.company_number),
  })).sort((a, b) => collator.compare(a.company.name, b.company.name)
    || collator.compare(a.company.state, b.company.state)
    || collator.compare(a.number, b.number));
}

export function search(index, { query = '', state = '', status = '' } = {}) {
  if (query.trim().length > MAX_QUERY) return [];
  const name = nameIndex(query);
  const number = numberKey(query);
  const numberSearch = /\d/.test(number);
  const results = [];

  for (const entry of index) {
    const { company } = entry;
    if ((state && state !== company.state) || (status && status !== company.status)) continue;
    if (!query.trim()) {
      results.push({ company, match: '', score: 0, order: results.length });
      continue;
    }
    let score = Infinity;
    let match = '';
    if (numberSearch) {
      if (entry.number === number) [score, match] = [0, 'cin'];
      else if (number.length >= 3 && entry.number.includes(number)) [score, match] = [1, 'cin'];
      else if (number.length >= 10 && Math.abs(entry.number.length - number.length) <= 1
        && distance(number, entry.number) === 1) [score, match] = [2, 'cin-close'];
    }
    if (!Number.isFinite(score) && name.words.length && !numberSearch) {
      const current = nameScore(name, entry.current);
      const former = nameScore(name, entry.former) + 0.1;
      [score, match] = former < current ? [former, 'former'] : [current, 'current'];
    }
    if (Number.isFinite(score)) results.push({ company, match, score, order: results.length });
  }

  // A complete, valid identifier uniquely identifies the record. If a filter
  // hides it, retain the empty result so the interface can explain the filter.
  if (numberSearch && index.some(entry => entry.number === number)) {
    return results.filter(result => result.score === 0);
  }
  return results.sort((a, b) => a.score - b.score || a.order - b.order);
}
