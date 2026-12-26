# FileSure company search — Codex transcript

## User


# Files mentioned by the user:

## companies.csv: /home/cipher/Downloads/companies.csv

Distinguish instructions in attached documents from the user's request.

## My request:
# Company search

Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian  company and LLP: master data, directors, financials, filings and the  original MCA documents. A small team builds it with the best AI tools  available.

**Use AI. We expect it.** Claude, ChatGPT,  Cursor, Copilot, anything you like. We are not testing whether you can  work without AI. We are testing how well you work with it: how you  prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by **Saturday, 26 December at 11:59 pm India time**.

## The task: build a company search

People rarely type a  company’s name the way it’s registered. Build a search page over our  list of 600 made-up companies that finds the right one anyway. It  should:

- Find companies by name, old name or company number, even with a spelling mistake
- Show enough to tell two similar companies apart
- Filter by state and status
- Make it clear when nothing matches, and what to try next

[Download the company list (CSV)](https://careers.filesure.in/public/data/companies.csv)



Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).



**Design counts as much as the code.** Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

- How clear and pleasant it is to use, the first time, with no instructions
- Layout, typography, spacing and colour
- How it looks and works on a phone as well as on a laptop
- What it shows when the input is empty, wrong, or very long

## What to send

1. **Live link to the page.** It must open for anyone, without signing in.
2. **Code repository.** A public GitHub link, with all your code pushed.
3. **Your full AI chats.** Every conversation you had with AI for  this task, unedited. We read them to see how you prompt. For Claude.ai  or ChatGPT, share links to the chats, **and also save each chat as a Markdown file (.md)** in a folder named **ai-chats**  in your repository. Use a chat-export browser extension: it saves the  whole chat as Markdown in one click. We need Markdown, not PDF or  screenshots. Open the file and check it shows your own messages in full.  Don’t ask the AI to write out the chat for you: that is a rewrite, not  the chat. We can’t always open share links, and a chat we can’t read  counts as not sent. For Claude Code, Cursor or another editor, export  the chat history into that same folder.
4. **A video, 10 minutes or less,** with your screen, face and  voice. Show the page working, explain one design decision you are proud  of, walk through the code, and show at least one place the AI got  something wrong and how you caught it.

Without the AI chats and the video, the project is not reviewed.

## The next round: live, with your AI tools

If we shortlist you,  we meet for 30 minutes on a video call. You share your screen, and we  ask you to change something in your own page, live, using whatever AI  tools you like, while you talk us through it.

## What we look at

- **Does it work?** We’ll search for misspelt names, old names and near-twins.
- **Is it well designed?** Would a first-time visitor understand it and enjoy it?
- **How do you prompt?** Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
- **Do you understand what you built?** Can you explain it simply?



Now this is a new FileSure internship assignment i have to complete it.&#x20;

Read all the instructions carefully and execute the project according to it nothing should be less, you can add more features if you want.

i have attached the companies.csv file 


## Assistant

I’ll inspect the CSV and workspace, then build and test the search page. I’ll also check what I can publish from this session and what needs your participation for the submission.

## Assistant

The CSV contains 600 unique company numbers and 90 former names. Several registered names appear five times, so I’ll keep the CIN, state, incorporation date, and status visible on each result.

## Assistant

Testing found a ranking issue with pasted names. `KaveriyaTrading` put the “India” variant first, while the spaced query favored the closer name. I’m fixing that and adding a regression test with the supplied records.

## Assistant

::browser-complete{title="Checked GitHub sign-in"}

## Assistant

::browser-complete{title="Verified desktop and mobile search"}

## Assistant

The browser checks passed for the main search flows on desktop and phone, including a 2,000-character paste. The in-app GitHub browser is signed out. I’ll check whether the Sites skill can provide a public preview while the GitHub repository is pending.

## User

[https://github.com/tejasz29/FileSure](https://github.com/tejasz29/FileSure)


## Assistant

I’ll check the FileSure repository you shared, preserve any existing work, and verify the deployment status before publishing.

## Assistant

The site is live with public access enabled. The GitHub repository was empty, and the first commit is in place. I’ll verify the hosted files against the tested copy and finish publishing the code and transcript.

## Assistant

Your **FileSure company search is built, deployed, and pushed to GitHub.**

### Submission links

| Deliverable | Status |
|---|---|
| [Live website](https://filesure-company-search-tejasz29.brainyraven65536.chatgpt.site) | ✅ Public |
| [GitHub repository](https://github.com/tejasz29/FileSure) | ✅ Published |
| [AI conversation](https://chatgpt.com/s/cx_6b2eaf0ac0e88191bc138319337ba8d0) | ✅ Shared |
| [Markdown chat export](https://github.com/tejasz29/FileSure/blob/main/ai-chats/codex.md) | ✅ Uploaded |
| Video walkthrough | ⏳ Requires you |

### Features implemented

- Search across all 600 companies, including 90 former names.
- Typo-tolerant company names and CIN search.
- State and status filters.
- Responsive desktop and mobile layouts.
- Copy CIN, pagination, and shareable search URLs.
- Helpful empty states and oversized-input handling.

**All 10 automated tests passed.** I also verified the mobile and desktop layouts and confirmed anonymous access to the deployed website.

### What remains

Record your walkthrough with your face, screen, and voice. I've prepared a [5–7 minute recording guide](/home/cipher/Documents/Codex/2026-12-25/company-search-thank-you-for-applying/outputs/recording-guide.md), including a genuine AI ranking mistake discovered and corrected during development.

The chat export contains the conversation through the publishing update. Refresh it if you continue working with AI.

Submit everything through [Send your work](https://careers.filesure.in/project/send) by **26 December, 11:59 PM IST**.

## User

explain me what is the project what we have to actually build and what did you developed 


## Assistant

# 1. What is this FileSure project?

FileSure is a platform that provides information about Indian companies and LLPs, including their registration details, directors, financials, and legal filings.

Imagine you're a **Chartered Accountant (CA)** who wants to find information about a company.

The company's actual registered name is:

> Kaveriya Trading Private Limited

But you might search for it using any of these variations:

- `Kaveriya Trading`
- `Kaveriya Trading Pvt Ltd`
- `Kaveryia Trading` — spelling mistake
- `KaveriyaTrading` — missing space
- Its previous registered name
- Its company identification number (CIN)

FileSure wants you to build a search engine that can understand these variations and find the correct company.

**In simple words, we're building something like a Google search specifically for companies.**

---

# 2. What exactly did they ask us to build?

They provided a CSV file containing **600 fictional companies**.

Each company contains seven fields.

| Field | Example | Meaning |
|---|---|---|
| Company number | U91543WB1991PTC100411 | Unique corporate identification number |
| Name | Quillon Agro India Private Limited | Current registered name |
| Old name | Everline Foods Pvt Ltd | Previous company name |
| State | West Bengal | Registration state |
| Incorporated | 1991-10-04 | Date of incorporation |
| Status | Active | Current company status |
| Paid-up capital | ₹4,74,00,000 | Capital paid by shareholders |

They want us to build a website that solves four main problems.

### Problem 1 — People make spelling mistakes

If someone searches for `Kaveryia Trading`, the website should still find `Kaveriya Trading`.

This is called **fuzzy searching**.

### Problem 2 — Companies change their names

Suppose a company was previously called **Everline Foods Pvt Ltd**, and its current name is **Quillon Agro India Private Limited**.

If someone searches for the old name, our website should display the current company along with its previous name.

### Problem 3 — Multiple companies have identical names

In the supplied dataset, five companies have the exact registered name `Kaveriya Trading Private Limited`.

How will users identify the correct one?

We need to display additional information, such as their CIN, state, registration date, status, and capital.

### Problem 4 — Users need to narrow down results

Users should be able to filter companies by state and status.

For example, someone might want to find only active companies registered in Maharashtra.

---

# 3. What did I develop?

**Open your project here:** [Live FileSure Company Search](https://filesure-company-search-tejasz29.brainyraven65536.chatgpt.site)

I developed a responsive company search application with the following features.

| Feature | Implementation |
|---|---|
| Company name search | ✅ |
| Spelling mistake handling | ✅ |
| Previous company name search | ✅ |
| CIN search | ✅ |
| Partial CIN search | ✅ |
| Misspelled CIN search | ✅ |
| State filter | ✅ |
| Status filter | ✅ |
| Similar company identification | ✅ |
| Mobile responsive design | ✅ |
| No results handling | ✅ |
| Long input handling | ✅ |
| Copy CIN button | ✅ |
| Pagination | ✅ |
| Shareable search URLs | ✅ |
| Automated testing | ✅ |
| Public deployment | ✅ |

### Dataset analysis

Before developing the application, I analyzed the CSV.

| Metric | Value |
|---|---:|
| Total companies | 600 |
| Unique CINs | 600 |
| Companies with previous names | 90 |
| States | 10 |
| Active companies | 339 |
| Amalgamated companies | 91 |
| Strike Off companies | 85 |
| Under Liquidation companies | 85 |

---

# 4. How does our search engine actually work?

This is the most important part for your interview.

Suppose a user enters:

```text
Kaveryia Trading Pvt. Ltd.
```

Our search engine processes it in several steps.

### Step 1 — Normalization

We convert the input into a standardized format.

```text
Original input:
Kaveryia Trading Pvt. Ltd.

After normalization:
kaveryia trading private limited
```

We handle:

- Uppercase and lowercase letters
- Unnecessary spaces
- Punctuation
- Common abbreviations such as Pvt and Ltd

### Step 2 — Fuzzy matching

We compare the user's input with company names.

```text
User input:      Kaveryia
Actual name:     Kaveriya
```

The letters `y` and `i` are swapped.

We use an algorithm called **Optimal String Alignment distance**, a variation of Damerau–Levenshtein distance.

It calculates how many edits are required to transform one word into another.

| Operation | Example |
|---|---|
| Insertion | Tradng → Trading |
| Deletion | Tradingg → Trading |
| Replacement | Tr ding → Trading (replacing the space with “a”) |
| Transposition | Tradign → Trading |

Our algorithm allows small spelling mistakes depending on word length.

### Step 3 — Ranking

The search engine calculates a score for matching companies.

Closer matches appear first.

For example, searching `Kaveriya Trading` prioritizes companies with that exact core name before broader variants such as `Kaveriya Trading India Private Limited`.

### Step 4 — Apply filters

If the user selects Karnataka and Active, only companies satisfying both conditions are displayed.

### Step 5 — Display results

The website displays the matching companies in cards, with 12 results per page.

```mermaid
flowchart TD
    A[User enters search query] --> B[Normalize input]
    B --> C{Does it contain digits?}
    C -->|Yes| D[Search company numbers]
    C -->|No| E[Search current and former names]
    E --> F[Exact and fuzzy matching]
    D --> G[Filter and rank matches]
    F --> G
    G --> H{Any matches?}
    H -->|Yes| I[Display company cards]
    H -->|No| J[Display helpful recovery message]
```

---

# 5. Which technologies did we use?

We built this project using **Vanilla JavaScript, HTML, and CSS**, with the supplied CSV as our data source.

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive layouts |
| JavaScript ES Modules | Application functionality |
| CSV | Company records |
| Fuzzy matching algorithm | Spelling mistake handling |
| Node.js | Automated testing |
| GitHub | Source code management |
| ChatGPT Sites | Public hosting |

### Why didn't we use React, Node.js backend, or MongoDB?

The assignment contains only 600 records, and the dataset is static.

The browser can comfortably load and search these records directly.

This approach provides:

- No database setup
- No backend maintenance
- No external search API costs
- No additional network requests for each search
- Simple deployment
- Easier code modification during the live interview

If the dataset grows to millions of companies, we could introduce a backend and an indexed search system such as PostgreSQL with trigram indexing or Elasticsearch.

---

# 6. Understanding our project structure

**GitHub:** [tejasz29/FileSure](https://github.com/tejasz29/FileSure)

```text
FileSure/
│
├── index.html
├── styles.css
├── app.mjs
├── search.mjs
├── csv.mjs
├── icon.svg
├── README.md
│
├── data/
│   └── companies.csv
│
├── tests/
│   └── search.test.mjs
│
└── ai-chats/
    └── codex.md
```

### `index.html`

Contains the website's structure.

- Navigation header
- Search bar
- Filter dropdowns
- Results section
- Pagination controls

### `styles.css`

Controls the visual appearance.

- Colours
- Typography
- Spacing
- Company cards
- Mobile responsiveness
- Status badges

### `app.mjs`

Connects the user interface with the search engine.

It handles:

- Loading the CSV file
- Reading user input
- Search button clicks
- Applying filters
- Rendering results
- Copying CINs
- Pagination
- Updating the URL

### `search.mjs` — Most important file

This contains the core intelligence of the application.

| Function | Responsibility |
|---|---|
| `normalize()` | Cleans and standardizes text |
| `nameIndex()` | Prepares names for searching |
| `distance()` | Calculates spelling differences |
| `tokenScore()` | Scores individual word matches |
| `nameScore()` | Scores complete company names |
| `createIndex()` | Prepares all company records |
| `search()` | Finds, filters, and ranks results |

### `csv.mjs`

Converts the supplied CSV data into JavaScript objects.

For example, a CSV row becomes:

```javascript
{
  company_number: "U91543WB1991PTC100411",
  name: "Quillon Agro India Private Limited",
  old_name: "Everline Foods Pvt Ltd",
  state: "West Bengal",
  incorporated: "1991-10-04",
  status: "Active",
  paid_up_capital_inr: "47400000"
}
```

### `tests/search.test.mjs`

Contains ten automated tests that verify the search functionality.

All ten passed during development.

### `ai-chats/codex.md`

Contains the exported conversation through the publishing update, as required by FileSure. This subsequent discussion should also be included in the final export before submission.

---

# 7. How can you test the project yourself?

Open the [live website](https://filesure-company-search-tejasz29.brainyraven65536.chatgpt.site) and try these searches one by one.

| Search input | What you should observe |
|---|---|
| `Kaveriya Trading` | Multiple similar company records |
| `Kaveryia Tradng` | Results despite two spelling mistakes |
| `Everline Foods` | Company found through its previous name |
| `Everlne Foods` | Previous name with a spelling mistake |
| `KaveriyaTrading` | Search without a space |
| `Kaveriya Trading Pvt Ltd` | Abbreviation handling |
| `U63241UP2023PTC100000` | Exact CIN match |
| `U63241UP2023PTC10000O` | Mistyped CIN with a verification message |
| `100000` | Partial CIN search |
| `xyzabcdefgh` | No results message |
| Empty search | Browse all 600 companies |

Also try changing the state and status filters simultaneously.

---

# 8. What mistake did AI make during development?

FileSure specifically asks you to explain one mistake AI made and how it was caught.

We have a genuine example from development.

### The problem

When testing the following query:

```text
KaveriyaTrading
```

The initial algorithm displayed this result first:

```text
Kaveriya Trading India Private Limited
```

The more relevant result was:

```text
Kaveriya Trading Private Limited
```

### Why did it happen?

The algorithm recognized both company names as prefix matches after removing spaces. It gave them equal priority, allowing alphabetical ordering to determine the first result.

### How was it fixed?

I added a comparison that checks the compact core company name before checking broader prefix matches.

I also added a regression test to ensure the same issue is caught if it returns.

You can independently verify this by running the search and inspecting the corresponding test in the repository.

---

# 9. What is FileSure actually evaluating?

This assignment evaluates four things.

| Area | What they want to know |
|---|---|
| Functionality | Can you solve a real-world search problem? |
| UI/UX design | Can you create an intuitive professional interface? |
| AI collaboration | Can you use AI effectively and verify its output? |
| Technical understanding | Can you explain and modify the code yourself? |

They explicitly encourage using AI. Your responsibility is to understand the implementation, evaluate the results, and explain your decisions.

---

# 10. What should you say if the interviewer asks you to explain your project?

You can explain it in your own words along these lines:

> I built a responsive company search application for FileSure using HTML, CSS, and JavaScript.
>
> The application searches across 600 fictional Indian companies using their current names, previous names, and Corporate Identification Numbers.
>
> The main challenge was handling spelling mistakes, inconsistent abbreviations, and companies with identical registered names.
>
> To solve this, I used text normalization, fuzzy matching with Optimal String Alignment distance, and relevance-based ranking.
>
> I also implemented state and status filters, responsive company cards, pagination, and helpful empty states.
>
> Since the dataset contains only 600 records, I chose client-side searching to keep the application lightweight and easy to maintain.
>
> I used Codex to assist with implementation and testing. During testing, we discovered and corrected a ranking issue involving company names entered without spaces.

**My recommendation is to focus on understanding `search.mjs` and `app.mjs` first.** These two files contain most of the functionality that FileSure could ask you to explain or modify during the live interview.

## User

make the site ui look more good and clean it should not look like generic and make atleast 10 commits for this task


## Assistant

I’ll redesign the search page around comparing similar companies, then test it on phone and desktop. I’ll split the work into at least 10 meaningful commits, push them to GitHub, and update the live site.

## Assistant

I’m using the ImageGen skill for an original Mumbai waterfront illustration. The results will use aligned columns on desktop and compact records on phones, with bookmarks for companies you want to compare.

## Assistant

The new masthead uses a Mumbai waterfront engraving and a quieter palette. I’m aligning the CIN, state, date, capital, and status so you can scan down the list and spot differences between near-identical names.

## Assistant

::browser-complete{title="Checked responsive layout and bookmarks"}

## User

give me a full video guide what to speak and what actions to perform and do i need to show my face and how should i do it 


## Assistant

Yes, FileSure requires your face, voice, and screen in the same video. I’ll prepare a timed script with exact searches, clicks, and code to show, and finish publishing the redesign so the guide matches the live page.

## Assistant

GitHub confirms 10 new commits on `main`, and all 10 search tests passed. The script uses two real Karnataka records with the same name and a ranking bug you can verify on camera.
