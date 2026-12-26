import { readCompanies } from './csv.mjs';
import { createIndex, MAX_QUERY, search } from './search.mjs';

const byId = id => document.getElementById(id);
const form = byId('search');
const input = byId('query');
const stateSelect = byId('state');
const statusSelect = byId('status');
const clearInput = byId('clear-query');
const clearFilters = byId('reset-filters');
const heading = byId('results-title');
const count = byId('count');
const list = byId('companies');
const message = byId('message');
const context = byId('result-context');
const error = byId('query-error');
const pagination = byId('pagination');
const previous = byId('previous');
const next = byId('next');
const examples = [...document.querySelectorAll('[data-query]')];
const PAGE_SIZE = 12;
const numberFormat = new Intl.NumberFormat('en-IN');
const dateFormat = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
});
const icons = {
  bookmark: '<path d="M5 3h10a1 1 0 0 1 1 1v13l-6-4-6 4V4a1 1 0 0 1 1-1Z"/>',
  copy: '<rect x="7" y="6" width="9" height="11" rx="1.5"/><path d="M12 6V4a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h2"/>',
  search: '<circle cx="8.8" cy="8.8" r="4.9"/><path d="m12.4 12.4 4 4"/>',
};

let index = [];
let query = '';
let matches = [];
let page = 1;

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function icon(name) {
  const template = document.createElement('template');
  // Only application-defined icon paths enter this markup.
  template.innerHTML = '<svg width="19" height="19" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">' + icons[name] + '</svg>';
  return template.content;
}

const savedToggle = byId('saved');
savedToggle.prepend(icon('bookmark'));
let savedOnly = false;
let saved = new Set();
try {
  saved = new Set(JSON.parse(localStorage.getItem('filesure.saved') || '[]'));
} catch {
  // Bookmarks still work in memory when storage is unavailable.
}

function bookmark(company) {
  const number = company.company_number;
  const button = element('button', 'bookmark');
  button.type = 'button';
  button.append(icon('bookmark'));
  function update() {
    button.setAttribute('aria-pressed', String(saved.has(number)));
    button.title = saved.has(number) ? 'Remove from saved' : 'Save company';
    button.setAttribute('aria-label', button.title + ' ' + company.name + ' ' + number);
    byId('saved-count').textContent = saved.size;
  }
  update();
  button.addEventListener('click', () => {
    if (saved.has(number)) saved.delete(number);
    else saved.add(number);
    try {
      localStorage.setItem('filesure.saved', JSON.stringify([...saved]));
    } catch {
      savedToggle.title = 'Saved for this session only';
    }
    update();
    if (savedOnly) {
      apply();
      savedToggle.focus();
    }
  });
  return button;
}

function toggleSaved() {
  savedOnly = !savedOnly;
  savedToggle.setAttribute('aria-pressed', String(savedOnly));
  apply();
}

savedToggle.addEventListener('click', toggleSaved);

function addDetail(details, label, value) {
  const pair = element('div');
  pair.append(element('dt', '', label), element('dd', '', value));
  details.append(pair);
}

function renderCompany({ company, match }) {
  const card = element('li', 'company-card');
  const head = element('div', 'card-head');
  const symbol = element('span', 'company-symbol');
  const words = company.name.split(' ');
  symbol.textContent = words.slice(0, 2).map(word => word[0]).join('');
  symbol.setAttribute('aria-hidden', 'true');
  symbol.dataset.tone = (words[1] || words[0]).charCodeAt(0) % 5;
  const title = element('div', 'card-title');
  title.append(element('h3', '', company.name));
  if (company.old_name) {
    const former = element('p', 'former', 'Formerly ');
    former.append(element('span', match === 'former' ? 'match' : '', company.old_name));
    title.append(former);
  }

  const badge = element('span', 'status ' + company.status.toLowerCase().replaceAll(' ', '-'), company.status);
  head.append(symbol, title);
  const id = element('div', 'company-id');
  const idLabel = element('span', 'visually-hidden', 'CIN ');
  const code = element('code', match === 'cin' || match === 'cin-close' ? 'match' : '', company.company_number);
  const copy = element('button', 'copy');
  copy.type = 'button';
  copy.title = 'Copy CIN';
  copy.setAttribute('aria-label', 'Copy CIN ' + company.company_number);
  copy.append(icon('copy'));
  const feedback = element('span', 'copy-feedback');
  feedback.setAttribute('role', 'status');
  let timer;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(company.company_number);
      feedback.textContent = 'Copied';
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren(code);
      feedback.textContent = 'Selected';
    }
    clearTimeout(timer);
    timer = setTimeout(() => { feedback.textContent = ''; }, 2000);
  });
  id.append(idLabel, code, copy, feedback);

  const details = element('dl', 'card-details');
  addDetail(details, 'State', company.state);
  addDetail(details, 'Incorporated', dateFormat.format(new Date(company.incorporated)));
  addDetail(details, 'Paid-up capital', '₹' + numberFormat.format(Number(company.paid_up_capital_inr)));
  title.append(id);
  card.append(head, details, badge, bookmark(company));
  return card;
}

function action(label, handler, main = false) {
  const button = element('button', main ? 'primary' : 'text-button', label);
  button.type = 'button';
  button.addEventListener('click', handler);
  return button;
}

function showMessage(title, description, actions = []) {
  const symbol = element('span', 'empty-icon');
  symbol.append(icon('search'));
  message.replaceChildren(symbol, element('h3', '', title), element('p', '', description), ...actions);
  message.hidden = false;
}

function clearQuery() {
  input.value = '';
  apply();
  input.focus();
}

function resetFilters() {
  stateSelect.value = '';
  statusSelect.value = '';
  apply();
  stateSelect.focus();
}

function render(tooLong = false) {
  const offset = (page - 1) * PAGE_SIZE;
  const shown = matches.slice(offset, offset + PAGE_SIZE);
  const filtered = Boolean(stateSelect.value || statusSelect.value);
  const distinctQuery = query.replace(/\s+/g, ' ');
  heading.textContent = savedOnly ? 'Saved companies' : query ? 'Search results' : filtered ? 'Filtered companies' : 'All companies';
  count.hidden = tooLong;
  count.textContent = numberFormat.format(matches.length);
  count.setAttribute('aria-label', matches.length + (matches.length === 1 ? ' company' : ' companies'));
  clearFilters.hidden = !filtered;
  clearInput.hidden = !input.value;
  context.hidden = !query || tooLong;
  context.textContent = query && !tooLong ? 'Search for “' + distinctQuery + '”'
    + (matches.some(result => result.match === 'cin-close') ? ' · Close CIN matches shown. Confirm the full number before using a result.' : '') : '';
  error.hidden = !tooLong;
  error.textContent = tooLong ? 'Enter ' + MAX_QUERY + ' characters or fewer. Try a short name or one CIN.' : '';
  if (tooLong) input.setAttribute('aria-invalid', 'true');
  else input.removeAttribute('aria-invalid');
  byId('columns').hidden = !shown.length;
  list.replaceChildren(...shown.map(renderCompany));
  message.hidden = true;

  if (tooLong) {
    showMessage('Shorten your search', 'Keep the distinctive part of the company name, or paste a single CIN.', [
      action('Edit search', () => { input.focus(); input.select(); }, true),
    ]);
  } else if (savedOnly && !matches.length) {
    showMessage(saved.size ? 'No saved companies match' : 'No saved companies yet',
      saved.size ? 'Change your search or filters to see more saved companies.' : 'Use the bookmark beside a company to keep it here.',
      [action('Browse directory', toggleSaved, true)]);
  } else if (!matches.length) {
    const unfiltered = filtered && search(index, { query }).length;
    if (unfiltered) {
      showMessage('No matches with these filters', 'Try another state or status, or clear your filters to see more results.', [
        action('Clear filters', resetFilters, true),
      ]);
    } else {
      showMessage('No companies found', 'Try fewer words, a former name, or the company’s CIN.', [
        action('Edit search', () => { input.focus(); input.select(); }, true),
        action('Clear search', clearQuery),
      ]);
    }
  }

  pagination.hidden = matches.length <= PAGE_SIZE;
  byId('range').textContent = offset + 1 + '–' + (offset + shown.length) + ' of ' + matches.length;
  previous.disabled = page === 1;
  next.disabled = offset + shown.length >= matches.length;
}

function syncUrl() {
  const url = new URL(window.location.href);
  // Keep oversized pasted text out of the shareable URL.
  const values = { q: query.length <= MAX_QUERY ? query : '', state: stateSelect.value, status: statusSelect.value };
  for (const [key, value] of Object.entries(values)) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  if (url.href !== window.location.href) history.replaceState(null, '', url);
}

let searchTimer;
function apply() {
  clearTimeout(searchTimer);
  query = input.value.trim();
  page = 1;
  const pool = savedOnly ? index.filter(entry => saved.has(entry.number)) : index;
  matches = search(pool, { query, state: stateSelect.value, status: statusSelect.value });
  syncUrl();
  render(query.length > MAX_QUERY);
}

function changePage(delta) {
  page += delta;
  render();
  heading.tabIndex = -1;
  heading.focus();
}

function addOptions(select, values) {
  for (const value of [...new Set(values)].sort()) select.add(new Option(value, value));
}

async function load() {
  message.hidden = true;
  count.textContent = 'Loading companies…';
  list.setAttribute('aria-busy', 'true');
  try {
    const response = await fetch(new URL('./data/companies.csv', import.meta.url));
    if (!response.ok) throw new Error('Dataset unavailable.');
    const companies = readCompanies(await response.text());
    index = createIndex(companies);
    saved = new Set(index.filter(entry => saved.has(entry.number)).map(entry => entry.number));
    byId('saved-count').textContent = saved.size;
    savedToggle.disabled = false;
    addOptions(stateSelect, companies.map(company => company.state));
    addOptions(statusSelect, companies.map(company => company.status));
    const params = new URLSearchParams(window.location.search);
    input.value = params.get('q') || '';
    for (const select of [stateSelect, statusSelect]) select.value = params.get(select.id) || '';
    for (const select of [stateSelect, statusSelect]) {
      if (select.selectedIndex === -1) select.selectedIndex = 0;
    }
    for (const control of [input, byId('submit'), stateSelect, statusSelect, ...examples]) control.disabled = false;
    apply();
  } catch (loadError) {
    console.error(loadError);
    count.textContent = 'Directory unavailable';
    showMessage('The directory couldn’t load', 'Check your connection and try loading the records again.', [
      action('Try again', load, true),
    ]);
  } finally {
    list.setAttribute('aria-busy', 'false');
  }
}

form.addEventListener('submit', event => {
  event.preventDefault();
  apply();
});
input.addEventListener('input', () => {
  clearInput.hidden = !input.value;
  clearTimeout(searchTimer);
  if (!input.value || input.value.trim().length > MAX_QUERY || !error.hidden) apply();
  else searchTimer = setTimeout(apply, 220);
});
input.addEventListener('keydown', event => {
  if (event.key === 'Escape' && input.value) clearQuery();
});
clearInput.addEventListener('click', clearQuery);
stateSelect.addEventListener('change', apply);
statusSelect.addEventListener('change', apply);
clearFilters.addEventListener('click', resetFilters);
previous.addEventListener('click', () => changePage(-1));
next.addEventListener('click', () => changePage(1));
for (const example of examples) {
  example.addEventListener('click', () => {
    input.value = example.dataset.query;
    apply();
    input.focus();
  });
}
load();
