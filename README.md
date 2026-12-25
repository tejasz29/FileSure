# Company search

[Open the live demo](https://filesure-company-search-tejasz29.brainyraven65536.chatgpt.site)

A responsive directory for the 600 fictional companies in the FileSure take-home dataset. Search by registered name, former name or CIN, then narrow the results by state and company status.

## Run locally

Open a terminal in this folder and run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the local site](http://127.0.0.1:8000). The site needs an HTTP server to load its JavaScript modules and CSV. It has no dependencies or build step.

Run the regression tests with Node.js 22 or newer:

```sh
node --test tests/search.test.mjs
```

## Try these searches

| Query or action | Expected result |
| --- | --- |
| `Kaveryia Tradng` | Kaveriya Trading results, with the best name matches first |
| `KaveriyaTrading` | Exact core names before the “India” variant |
| `Kaveriya Trading Private Limited` | Same-name companies can be compared by CIN, state and incorporation date |
| `Everlne Foods` | Quillon Agro India Private Limited, with its former name marked |
| `U63241UP2023PTC100000` | One exact record for Chandika Textiles Private Limited |
| `U63241UP2023PTC10000O` | A close CIN match with a prompt to confirm the identifier |
| `Everline Foods`, then state `Delhi` | A filter-specific empty state with a clear-filters action |
| A blank query | Browse the directory in alphabetical order |
| `zzzz quantum penguin` or a paste over 160 characters | A recovery message with an editable search field |

## How it works

- `csv.mjs` reads the supplied CSV as-is. `search.mjs` indexes normalized current names, former names, and CINs in memory.
- Name matching handles case, common legal abbreviations, spacing, prefixes, and small typos. Each query token needs a match. A length-based limit keeps very short terms from matching loosely. Current names win otherwise equal matches.
- A complete exact CIN has priority. Partial numbers can match directly. Near-full CINs allow one insertion, deletion, substitution, or adjacent transposition.
- `app.mjs` manages search, filters, pagination, copy controls, and URL state. Company fields appear as text. Dates use a fixed time zone to preserve the recorded calendar day and capital uses Indian digit grouping.
- The same fields stay visible on phone and laptop. Identical company names can correspond to different CINs, states, statuses, and incorporation dates.

The supplied sample dataset is fictional. This is an internship assignment demo.
