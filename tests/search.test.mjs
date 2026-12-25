import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { readCompanies } from '../csv.mjs';
import { createIndex, MAX_QUERY, search } from '../search.mjs';

const companies = readCompanies(readFileSync(new URL('../data/companies.csv', import.meta.url), 'utf8'));
const index = createIndex(companies);
const number = 'U63241UP2023PTC100000';
const formerNumber = 'U91543WB1991PTC100411';
const run = (query, filters = {}) => search(index, { query, ...filters });
const ids = results => results.map(result => result.company.company_number);

test('the supplied CSV yields 600 unique companies and 90 former names', () => {
  assert.equal(companies.length, 600);
  assert.equal(new Set(ids(run(''))).size, 600);
  assert.equal(companies.filter(company => company.old_name).length, 90);
});

test('parses BOM, quoted delimiters, escaped quotes, and CRLF', () => {
  const header = 'company_number,name,old_name,state,incorporated,status,paid_up_capital_inr';
  const [company] = readCompanies('\uFEFF' + header + '\r\nX,"Acme, ""India""","A\nB",Delhi,2000-01-01,Active,99\r\n');
  assert.equal(company.name, 'Acme, "India"');
  assert.equal(company.old_name, 'A\nB');
  assert.throws(() => readCompanies('invalid'));
});

test('normalizes legal suffixes and keeps identical registered names visible', () => {
  const result = run('  kaveriya TRADING pvt. ltd.  ');
  assert.equal(result.filter(item => item.company.name === 'Kaveriya Trading Private Limited').length, 5);
  assert.equal(new Set(ids(result.slice(0, 5))).size, 5);
  assert.ok(result.slice(0, 5).every(item => item.company.name === 'Kaveriya Trading Private Limited'));
});

test('joined name tokens rank exact core names ahead of the India variant', () => {
  assert.equal(run('KaveriyaTrading')[0].company.name, 'Kaveriya Trading Private Limited');
});

test('handles a transposition and a missing letter across name tokens', () => {
  assert.equal(run('Kaveryia Tradng')[0].company.name, 'Kaveriya Trading Private Limited');
});

test('finds a misspelt former name and identifies the matching field', () => {
  const top = run('Everlne Foods')[0];
  assert.equal(top.company.company_number, formerNumber);
  assert.equal(top.company.name, 'Quillon Agro India Private Limited');
  assert.equal(top.match, 'former');
});

test('a registered name outranks an identical normalized former name', () => {
  const results = run('Bluepeak Chemicals Pvt Ltd');
  assert.equal(results[0].match, 'current');
  assert.equal(results[1].match, 'former');
});

test('finds a case-insensitive, separator-normalized, partial, or mistyped CIN', () => {
  assert.deepEqual(ids(run('u63241-up 2023 ptc100000')), [number]);
  assert.deepEqual(ids(run('100000')), [number]);
  const mistyped = run('U63241UP2023PTC10000O');
  assert.deepEqual(ids(mistyped), [number]);
  assert.equal(mistyped[0].match, 'cin-close');
  assert.equal(run('U63241PU2023PTC100000')[0].company.company_number, number);
});

test('filters compose across query, state, and status without replacing an exact CIN', () => {
  assert.deepEqual(ids(run('Everline Foods', { state: 'West Bengal', status: 'Active' })), [formerNumber]);
  assert.deepEqual(run('Everline Foods', { state: 'West Bengal', status: 'Strike Off' }), []);
  assert.deepEqual(run(number, { state: 'Delhi' }), []);
  const filtered = run('', { state: 'Rajasthan', status: 'Active' });
  assert.ok(filtered.length && filtered.every(({ company }) => company.state === 'Rajasthan' && company.status === 'Active'));
});

test('handles whitespace, punctuation-only, unrelated, and oversized queries', () => {
  assert.equal(run('  ').length, 600);
  assert.deepEqual(run('...?'), []);
  assert.deepEqual(run('zzzz quantum penguin'), []);
  assert.deepEqual(run('x'.repeat(MAX_QUERY + 1)), []);
});
