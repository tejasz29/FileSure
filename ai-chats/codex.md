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

## Assistant

**Yes, you must show your face.** FileSure explicitly requires your screen, face, and voice in the video. The maximum duration is 10 minutes. I recommend keeping it around **6–7 minutes**.

I've also completed the redesigned website and pushed 10 new development commits to GitHub.

- [Live website](https://filesure-company-search-tejasz29.brainyraven65536.chatgpt.site)
- [GitHub repository](https://github.com/tejasz29/FileSure)
- [Complete video script and recording guide](/home/cipher/Documents/Codex/2026-12-25/company-search-thank-you-for-applying/outputs/recording-guide.md)

# 1. How to record your video

I recommend using **OBS Studio**. It's free.

### Recording setup

1. Download [OBS Studio](https://obsproject.com/download).
2. Open OBS and select the recording configuration.
3. Under Sources, click **+** and add Display Capture.
4. Click **+** again and add Video Capture Device.
5. Select your laptop webcam.
6. Resize your webcam to approximately 15% of the screen.
7. Position it in the upper-right corner without covering important controls.
8. Check that your microphone is working.
9. Click **Start Recording**.

[Official OBS setup guide](https://obsproject.com/kb/quick-start-guide)

Your recording should look approximately like this:

```text
┌─────────────────────────────────────────────────────┐
│  FileSure                              ┌──────────┐ │
│                                        │          │ │
│  Company Search                        │ Your face│ │
│                                        │          │ │
│  [ Search company name ............. ] └──────────┘ │
│                                                     │
│  All companies                State       Status    │
│  ─────────────────────────────────────────────────  │
│  Company name       State     Capital     Status    │
│  Company name       State     Capital     Status    │
│  Company name       State     Capital     Status    │
└─────────────────────────────────────────────────────┘
```

### Recommended settings

| Setting | Recommendation |
|---|---|
| Resolution | 1920 × 1080 |
| FPS | 30 |
| Camera | Visible throughout |
| Audio | Your original voice |
| Duration | 6–7 minutes |
| Background | Clean wall |
| Clothing | Plain shirt or polo |
| Lighting | Facing a window or light |

Record a 15-second sample first and watch it.

# 2. Prepare these tabs before recording

Keep these tabs open in order.

1. [Live website](https://filesure-company-search-tejasz29.brainyraven65536.chatgpt.site)
2. [GitHub repository](https://github.com/tejasz29/FileSure)
3. [Company dataset](https://github.com/tejasz29/FileSure/blob/main/data/companies.csv)
4. [Search algorithm](https://github.com/tejasz29/FileSure/blob/main/search.mjs)
5. [Application logic](https://github.com/tejasz29/FileSure/blob/main/app.mjs)
6. [Automated tests](https://github.com/tejasz29/FileSure/blob/main/tests/search.test.mjs)
7. [AI chat history](https://github.com/tejasz29/FileSure/blob/main/ai-chats/codex.md)

Keep the following script open on your phone so you can refer to it while recording.

---

# 3. Complete video script

## Part 1 — Introduction

**Time: 0:00–0:30**

**Action:** Open the live website. Look into your camera and smile naturally.

**Speak:**

> Hello, my name is Tejas Eklare, and this is my submission for the FileSure internship take-home assignment.
>
> The objective of this project was to build a company search application that helps users find the right company even when they don't know its exact registered name.
>
> I developed a responsive web application using HTML, CSS and JavaScript, working with the dataset of 600 fictional companies provided by FileSure.
>
> Let me walk you through the application.

---

## Part 2 — Demonstrate spelling mistake handling

**Time: 0:30–1:10**

**Action:** Enter this exact search.

```text
Kaveryia Tradng
```

Press Enter.

**Speak:**

> One of the main challenges in this assignment was handling spelling mistakes.
>
> As you can see, I have intentionally made two spelling mistakes. I have swapped two letters in Kaveriya and removed a letter from Trading.
>
> Despite these mistakes, the application successfully identifies relevant companies.
>
> This is achieved using a fuzzy matching algorithm that calculates the difference between the user's input and registered company names.

Now search:

```text
Kaveriya Trading Pvt Ltd
```

**Speak:**

> The application also handles common abbreviations like Pvt and Ltd, differences in capitalization, punctuation and spacing.

---

## Part 3 — Similar companies and filters

**Time: 1:10–2:00**

**Action:** Search:

```text
Kaveriya Trading Private Limited
```

Select **Karnataka** in the state filter.

Point to the two matching Karnataka companies.

**Speak:**

> Another interesting challenge I found in the dataset was that multiple companies have exactly the same registered name.
>
> For example, these two companies have the same name and are registered in Karnataka.
>
> However, one was incorporated in 1985 and has been struck off, while the other was incorporated in 2024 and is currently active.
>
> This is why I decided to display the CIN, incorporation date, state, paid-up capital and company status directly in the results.

**Action:** Select **Active** from the status filter.

> Users can combine state and status filters to narrow down their search and identify the correct company.

Click the bookmark icon and open Saved.

> I also added a bookmarking feature that allows users to save companies for future reference. These bookmarks are stored locally in the browser using the company's unique CIN.

Return to the directory and clear filters.

---

## Part 4 — Search by previous company name

**Time: 2:00–2:35**

**Action:** Search:

```text
Everlne Foods
```

Notice that the letter `i` is missing.

**Speak:**

> Companies sometimes change their registered names, but users may still remember their previous names.
>
> Here, I am searching for Everline Foods, with an intentional spelling mistake.
>
> The application returns Quillon Agro India Private Limited because its previous registered name was Everline Foods Private Limited.
>
> I have highlighted the previous name so that users can immediately understand why this result appeared.

Point to the highlighted former name.

---

## Part 5 — Search by CIN

**Time: 2:35–3:10**

**Action:** Paste the following number.

```text
U63241UP2023PTC100000
```

**Speak:**

> Users can also search directly using a Corporate Identification Number, commonly known as a CIN.
>
> Since every company in the dataset has a unique CIN, an exact match returns the corresponding company.

Now replace the final zero with the letter O.

```text
U63241UP2023PTC10000O
```

**Speak:**

> Now I have intentionally replaced the last zero with the letter O.
>
> The application identifies a close match and displays a message asking the user to verify the number.
>
> I wanted to make this distinction clear because company identification numbers are important when working with legal and financial documents.

Click the copy icon.

> Users can also copy the registered CIN directly from the result.

---

## Part 6 — Empty states and mobile responsiveness

**Time: 3:10–3:50**

**Action:** Search:

```text
zzzz quantum penguin
```

**Speak:**

> I also considered situations where the application cannot find a matching company.
>
> In such cases, it provides a helpful message suggesting alternative search methods and allows users to edit or clear their search.

Paste a paragraph longer than 160 characters.

> Very long inputs are handled through validation, which prevents unnecessarily expensive searches and provides clear feedback.

Clear the search.

**Action:** Open the browser's developer tools and enable mobile device mode.

In Chrome on Windows or Linux, you can use `Ctrl + Shift + I`, followed by `Ctrl + Shift + M`.

> The application is also responsive. On smaller screens, the desktop columns are reorganized into individual records with labelled fields, allowing users to access the same information without horizontal scrolling.

Return to desktop mode.

---

## Part 7 — Explain your design decision

**Time: 3:50–4:25**

**Action:** Show the complete homepage and slowly scroll through the results.

**Speak:**

> One design decision I am particularly proud of is the way company information is organized.
>
> Since the target audience includes chartered accountants, lawyers and business owners, I wanted the interface to feel professional, trustworthy and easy to scan.
>
> I used a warm background, dark green accents, a custom Mumbai waterfront illustration and a clear typography hierarchy.
>
> I chose a structured table layout for desktop because users can compare multiple companies quickly. I also used colour-coded status indicators with text labels to make company statuses easy to identify.
>
> My main priority was reducing the effort required to verify a company.

---

## Part 8 — Code walkthrough

**Time: 4:25–5:35**

**Action:** Open the GitHub repository.

**Speak:**

> Let me briefly walk you through the technical implementation.
>
> I used Vanilla JavaScript, HTML and CSS. Since the provided dataset contains only 600 companies, client-side searching was sufficient for this use case.
>
> This keeps the application lightweight and eliminates the need for a separate backend or database.

Open [csv.mjs](https://github.com/tejasz29/FileSure/blob/main/csv.mjs).

> The CSV module reads the supplied dataset and converts each record into a JavaScript object.

Open [search.mjs](https://github.com/tejasz29/FileSure/blob/main/search.mjs).

Show these functions individually.

| Function | What to explain |
|---|---|
| `normalize()` | Cleans and standardizes user input |
| `distance()` | Calculates spelling differences |
| `tokenScore()` | Calculates individual word matches |
| `nameScore()` | Determines company name relevance |
| `createIndex()` | Prepares the company records |
| `search()` | Filters, matches and ranks results |

**Speak:**

> This is the main search module.
>
> The normalization function standardizes capitalization, punctuation and common abbreviations.
>
> For spelling mistakes, I used an algorithm called Optimal String Alignment distance, which is a variation of Damerau–Levenshtein distance.
>
> In simple terms, it calculates how many changes are required to convert one word into another.
>
> Based on these differences, the application assigns relevance scores to companies and displays the closest matches first.

Open [app.mjs](https://github.com/tejasz29/FileSure/blob/main/app.mjs).

> Finally, the application module connects the search logic with the user interface. It handles search input, filters, rendering results, pagination, bookmarks and copying company numbers.

---

## Part 9 — Explain where AI made a mistake

**Time: 5:35–6:30**

**This is an important part of the assignment. Don't skip it.**

Open the [AI chat history](https://github.com/tejasz29/FileSure/blob/main/ai-chats/codex.md) and find the message containing `ranking issue`.

**Speak:**

> I used OpenAI Codex to assist with development, design, implementation and testing.
>
> During testing, Codex identified an issue in the initial search algorithm that it had generated.
>
> When searching for Kaveriya Trading without a space, the algorithm initially ranked Kaveriya Trading India Private Limited above Kaveriya Trading Private Limited.
>
> Although both companies were relevant, the second company was a closer match to the user's query.

**Action:** Return to the website and demonstrate both searches.

```text
Kaveriya Trading
```

```text
KaveriyaTrading
```

> I can verify the corrected behaviour by comparing these two searches. Both now prioritize the closest company name.

Open the `nameScore()` function in [search.mjs](https://github.com/tejasz29/FileSure/blob/main/search.mjs#L51).

> The solution was to compare company names after removing spaces and common legal suffixes before checking broader prefix matches.

Open the [regression test](https://github.com/tejasz29/FileSure/blob/main/tests/search.test.mjs#L35).

> A regression test was also added to verify that the correct company appears first. This prevents the same ranking issue from going unnoticed in future changes.
>
> This experience demonstrated the importance of testing AI-generated code and verifying its behaviour against actual data.

Be honest about Codex discovering the original issue. Personally perform the verification before recording.

---

## Part 10 — Testing and conclusion

**Time: 6:30–7:00**

**Action:** Show the automated tests.

If you have the project locally, open the terminal inside the project folder and run:

```bash
node tests/search.test.mjs
```

All ten tests passed during development.

**Speak:**

> The project includes ten automated tests covering spelling mistakes, previous company names, CIN matching, duplicate company names, combined filters and invalid inputs.
>
> If this application were to scale to millions of companies, I would consider moving the search functionality to a backend with an indexed database.

Return to the homepage and look at the camera.

> Overall, my goal was to build a simple and reliable company search experience that helps users find and verify a company even when they have incomplete or incorrect information.
>
> Thank you for taking the time to review my submission. I look forward to the opportunity to discuss the project further.

Stop recording.

---

# 4. Quick reference sheet

Keep this table near you while recording.

| Time | Demonstration |
|---|---|
| 0:00 | Introduction |
| 0:30 | `Kaveryia Tradng` |
| 1:10 | `Kaveriya Trading Private Limited` |
| 1:30 | Karnataka + Active |
| 1:45 | Bookmarks |
| 2:00 | `Everlne Foods` |
| 2:35 | `U63241UP2023PTC100000` |
| 2:50 | `U63241UP2023PTC10000O` |
| 3:10 | Invalid and long input |
| 3:30 | Mobile responsiveness |
| 3:50 | Design decisions |
| 4:25 | Code walkthrough |
| 5:35 | AI mistake and correction |
| 6:30 | Testing and conclusion |
| 7:00 | Stop recording |

# 5. Final submission checklist

| Requirement | Status |
|---|---|
| [Live website](https://filesure-company-search-tejasz29.brainyraven65536.chatgpt.site) | ✅ Published |
| [Public GitHub repository](https://github.com/tejasz29/FileSure) | ✅ Published |
| [10 additional development commits](https://github.com/tejasz29/FileSure/commits/main/) | ✅ Completed |
| [AI Markdown transcript](https://github.com/tejasz29/FileSure/blob/main/ai-chats/codex.md) | ✅ Updated through your video-guide request |
| [Previous AI chat share link](https://chatgpt.com/s/cx_6b2eaf0ac0e88191bc138319337ba8d0) | Earlier snapshot |
| Video with face, screen and voice | ⏳ Record yourself |
| Final complete chat export and share link | ⏳ Refresh after finishing |
| [Submit assignment](https://careers.filesure.in/project/send) | ⏳ Pending |

Upload your recording to Google Drive with **Anyone with the link → Viewer** access, or use an unlisted YouTube video. Test the link in an incognito window before submitting.

**My personal advice:** Don't memorize every sentence. Practise twice, understand what each function does, and explain the project naturally. They're evaluating your understanding and your ability to work with AI. A confident explanation in simple English is perfectly sufficient.

## User


# Files mentioned by the user:

## codex-clipboard-4df3c833-bda7-4169-a5be-76e3c267c61b.png: /tmp/codex-clipboard-4df3c833-bda7-4169-a5be-76e3c267c61b.png
Image attachment: true

Distinguish instructions in attached documents from the user's request.

## My request:


<image name=[Image #1] path="/tmp/codex-clipboard-4df3c833-bda7-4169-a5be-76e3c267c61b.png">
</image>

## Assistant

I’ll check which OBS build and encoders are installed, then narrow down the OpenH264 error. I also noticed the screen capture sits above the webcam in your Sources list, which can hide your face.

## Assistant

I found the issue. Your Fedora installation has a placeholder OpenH264 codec, which prevents OBS from recording.

I've downloaded the working codec and successfully tested 1080p video encoding.

### Step 1 — Restart OBS with the fix

Completely close OBS. Open Terminal and run:

```bash
bash ~/Documents/Codex/2026-12-25/company-search-thank-you-for-applying/outputs/start-obs.sh
```

Use this launcher whenever you record with OBS.

### Step 2 — Fix your webcam

In your screenshot, the screen capture is covering your webcam.

Under **Sources**, drag the items into this order:

1. Video Capture Device (V4L2)
2. Screen Capture (PipeWire)
3. Audio Input Capture (PulseAudio)

Resize your webcam and position it in the upper-right corner.

### Step 3 — Test recording

- Click **Start Recording**.
- Minimize OBS to avoid the infinite screen effect.
- Speak for 15 seconds.
- Stop recording.
- Open **File → Show Recordings** and play the video.

The encoder fix passed my test. You'll need to confirm that OBS now records your screen, face and microphone together.

## User


# Files mentioned by the user:

## codex-clipboard-62562092-5e87-47ea-a424-bbf958538430.png: /tmp/codex-clipboard-62562092-5e87-47ea-a424-bbf958538430.png
Image attachment: true

Distinguish instructions in attached documents from the user's request.

## My request:


<image name=[Image #1] path="/tmp/codex-clipboard-62562092-5e87-47ea-a424-bbf958538430.png">
</image>

## Assistant

The screenshot shows a playback error. I’ll check the recorded MP4 for video and audio, then test a way to play it on your machine.

## Assistant

**Your OBS recording worked successfully!** The problem is with Fedora's default video player, which is missing the H.264 decoder.

I checked your recording and confirmed:

- ✅ Duration — 37 seconds
- ✅ Resolution — 1280 × 720
- ✅ Video — 30 FPS
- ✅ Audio — present

I've converted your recording into a compatible format and verified decoding.

**[Play your test recording here](outputs/OBS-test.webm)**

### For future recordings

The easiest solution is to open your MP4 recordings in Google Chrome.

1. Open Google Chrome.
2. Press `Ctrl + O`.
3. Select your recorded MP4 file.
4. Play the video.

You can continue recording with OBS using the launcher I provided earlier. Your original MP4 file is intact.

## User

now give me the pdf of the script 


## Assistant

I’ll use the PDF skill to format the walkthrough with timestamps, spoken lines, and on-screen actions, then check the rendered pages for readability.

## Assistant

[Download your FileSure Video Script PDF](/home/cipher/Documents/Codex/2026-12-25/company-search-thank-you-for-applying/outputs/FileSure-Video-Script.pdf)

The five-page PDF includes the complete 6–7 minute script, timestamps, exact search examples, highlighted on-screen actions, code walkthrough, AI mistake explanation, and recording setup.

## User


# Files mentioned by the user:

## codex-clipboard-0aa9bfe5-41b4-4491-89e4-cb806c936b34.png: /tmp/codex-clipboard-0aa9bfe5-41b4-4491-89e4-cb806c936b34.png
Image attachment: true

Distinguish instructions in attached documents from the user's request.

## My request:


<image name=[Image #1] path="/tmp/codex-clipboard-0aa9bfe5-41b4-4491-89e4-cb806c936b34.png">
</image>

## Assistant

I’ll check which codec the running OBS session loaded and whether I can fix the regular app shortcut so the error stops recurring.

## Assistant

I've fixed the recurring OpenH264 error in your OBS application shortcut and verified that the encoder works.

**Follow these steps now:**

1. Click **OK** on the error.
2. Completely close OBS using **File → Exit**.
3. Reopen OBS from your applications menu.
4. Click **Start Recording**.

You should no longer need to launch OBS through the terminal.

Your webcam placement also looks correct now. Minimize OBS once recording starts to avoid the infinite mirror effect.

## User

when im speaking im hearing my voice through the buds again how to off that, the voice should get recorded but i should not hear it while reording 


## Assistant

I’ll check OBS audio monitoring and the system audio routes to see what’s sending your microphone back to your earbuds.

## Assistant

I found the problem. Your **Audio Capture Device (ALSA)** is set to **Monitor and Output**, which sends your voice back into your earbuds.

### Fix it in OBS

1. Open OBS.
2. Click **Edit → Advanced Audio Properties**.
3. Find the **Audio Monitoring** column.
4. Set everything as follows.

| Audio source | Audio Monitoring |
|---|---|
| Desktop Audio | Monitor Off |
| Mic/Aux | Monitor Off |
| Audio Capture Device (ALSA) | **Monitor Off** |
| Audio Input Capture (PulseAudio) | Monitor Off |

5. Click **Close**.

**Don't mute your microphone.** Just disable monitoring.

Your voice will still be recorded, but you shouldn't hear yourself through your earbuds anymore.

Record a 10-second test and play it back to confirm.

## User

i created a video check which one is the longest 


## Assistant

I’ll check the actual playback durations of your OBS recordings and identify the longest one.

## Assistant

Your longest OBS recording from today is **6 minutes 45 seconds**.

**Filename:** `2026-12-26 21-53-43.mp4`

| Recording | Duration |
|---|---:|
| **21-53-43.mp4** | **6m 45s** |
| 21-47-37.mp4 | 1m 02s |
| 21-14-36.mp4 | 37s |
| 21-47-02.mp4 | 6s |
| 21-14-26.mp4 | 4s |

✅ Your longest recording is within FileSure's 10-minute limit.

You can find it in your **Home folder**.

## User

give me that video downloadable


## Assistant

I’ll copy the 6-minute 45-second MP4 into the downloads area and verify it matches your original.

## Assistant

[Download your FileSure video (MP4)](/home/cipher/Documents/Codex/2026-12-25/company-search-thank-you-for-applying/outputs/FileSure-Walkthrough.mp4)

- **Duration:** 6 minutes 45 seconds
- **Size:** 73.5 MB
- **Quality:** Original recording, verified unchanged.

## User

the screen is stuck in that video 


## Assistant

I’ll check the recording frame by frame to find where the screen freezes and whether the webcam or audio keeps going.

## Assistant

OBS logged that screen capture paused at 9:48 PM, about five minutes before recording started. I’ll use the video-understanding skill to check what made it into the file and whether any screen footage is recoverable.

## Assistant

I checked 811 frames across the full 6:45. Only the webcam area showed meaningful movement. I’ve extracted the audio so you can reuse it if you record the screen separately.

## Assistant

I checked your entire **6-minute 45-second recording**. Unfortunately, the screen capture was frozen throughout.

- ✅ Webcam was recording.
- ✅ Audio was recording.
- ❌ Screen capture was frozen.

OBS logs confirm that PipeWire screen capture paused before you started recording. The missing screen movements cannot be recovered from this file.

### Fix it before recording again

1. Open OBS.
2. Under **Sources**, right-click **Screen Capture (PipeWire)**.
3. Select **Properties**.
4. Click **Select Screen** and choose your entire monitor.
5. Confirm that moving your mouse and switching windows updates the OBS preview.
6. Record a 15-second test while navigating your website.
7. Play it back before recording the complete walkthrough.

**I've recovered your original audio**, so you can reuse it if needed.

[Download your recorded audio](/home/cipher/Documents/Codex/2026-12-25/company-search-thank-you-for-applying/outputs/FileSure-audio.m4a)

I recommend recording another short test and letting me verify it before you spend another seven minutes recording.

## User

give me the downloadable video, 7min26sec


## Assistant

I’ll look for the 7:26 recording, check that the screen moves, and make a downloadable copy.

## Assistant

I found the 7:26 MP4 and verified that the download matches the original. I’m checking samples from the screen area separately from the webcam.

## Assistant

[**Download your 7 minute 26 second video (MP4)**](/home/cipher/Documents/Codex/2026-12-25/company-search-thank-you-for-applying/outputs/FileSure-7m26s.mp4)

- **File size:** 101.6 MB
- **Duration:** 7:26
- **Screen capture:** ✅ Movement verified across multiple timestamps.
- **Original quality:** ✅ Preserved.

This recording is within FileSure's 10-minute limit.

## User

[https://filesure-company-search-tejasz29.brainyraven65536.chatgpt.site](https://filesure-company-search-tejasz29.brainyraven65536.chatgpt.site)
can you change the domain of this make it simple and remove chatgpt.site


## Assistant

I’ll check whether I can publish the same site at `tejasz29.github.io/FileSure/` and whether your current host has a custom domain available.

## Assistant

The shorter address currently returns 404. The GitHub connector can push code but can’t enable Pages, so I’ll check the repository’s Pages settings in the browser.

## Assistant

Yes, we can use a cleaner, free GitHub Pages URL:

**https://tejasz29.github.io/FileSure/**

I've opened the GitHub sign-in page. Please sign in using your GitHub account and reply **Done**.

I'll then enable GitHub Pages, verify the new URL, and update the repository's live demo link.

## User

done


## Assistant

I’ll check the signed-in Pages settings, enable publishing, and verify the new address before updating the README.

## Assistant

::browser-complete{title="Enabled GitHub Pages publishing"}

## Assistant

GitHub accepted `main` as the publishing source and started the build. I’ll check that the new URL loads the search app and all 600 records without signing in.

## Assistant

Your new website is live! 🎉

**[https://tejasz29.github.io/FileSure/](https://tejasz29.github.io/FileSure/)**

- ✅ Clean URL without `chatgpt.site`
- ✅ Free GitHub Pages hosting
- ✅ Public access without signing in
- ✅ All 600 company records verified
- ✅ GitHub README updated

Use this new link for your FileSure internship submission.

## User


# Files mentioned by the user:

## codex-clipboard-88929602-ee88-4a1a-a9ad-aa6cbdd4aa97.png: /tmp/codex-clipboard-88929602-ee88-4a1a-a9ad-aa6cbdd4aa97.png
Image attachment: true

Distinguish instructions in attached documents from the user's request.

## My request:


<image name=[Image #1] path="/tmp/codex-clipboard-88929602-ee88-4a1a-a9ad-aa6cbdd4aa97.png">
</image>

## Assistant

I’ll refresh the chat share link and Markdown export, then check whether there’s a shareable video link for the form.
