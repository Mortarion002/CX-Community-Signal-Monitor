# CX Community Signal Monitor

An agentic workflow that monitors Reddit communities for customer experience pain points, enriches signals using GPT-4o mini, and pipes structured insights into a Notion CRM — fully automated, runs every 6 hours.

Built as part of a project to map real-world NPS/CSAT pain points for B2B SaaS companies.

![Notion Output](screenshots/notion-output.png)

---

## What it does

- Scrapes 3 subreddits (`r/SaaS`, `r/CustomerSuccess`, `r/entrepreneur`) for posts mentioning NPS, CSAT, churn, and customer feedback tools
- Filters for relevance using keyword matching
- Enriches each post with GPT-4o mini — extracting pain point, buying intent, urgency, tools mentioned, and a suggested angle
- Outputs structured rows to a Notion database automatically every 6 hours

---

## Pipeline architecture

```
Schedule Trigger (every 6h)
    ├── Fetch r/SaaS          ──┐
    ├── Fetch r/CustomerSuccess ──┤── Merge → Keyword Filter → Limit
    └── Fetch r/entrepreneur  ──┘
                                        ↓
                              Basic LLM Chain (GPT-4o mini)
                                        ↓
                              Parse + Structure JSON
                                        ↓
                              Notion CRM Database
```

---

## Signal fields captured per post

| Field | Description |
|---|---|
| `title` | Reddit post title |
| `subreddit` | Source subreddit |
| `pain_point` | One-sentence problem summary |
| `intent` | buying / venting / learning / comparing |
| `urgency` | high / medium / low |
| `tool_mentioned` | Competitor or tool referenced |
| `elvan_angle` | How Elvan CX could address this signal |
| `score` | Relevance score 1–10 |
| `url` | Direct link to Reddit post |

---

## Tech stack

- **n8n** — workflow orchestration (self-hosted via Docker)
- **Reddit API** — public JSON endpoint, no auth required
- **OpenAI GPT-4o mini** — LLM enrichment and classification
- **Notion API** — structured CRM output
- **JavaScript** — custom parsing and filtering logic

---

## Setup

### 1. Prerequisites
- n8n running locally or on a server ([n8n install guide](https://docs.n8n.io/hosting/))
- OpenAI API key
- Notion integration token + database

### 2. Import the workflow
- Download `workflow/cx-signal-monitor.json`
- In n8n → Workflows → Import from file

### 3. Configure credentials
Add these credentials in n8n:
- `OpenAI` — your OpenAI API key
- `Notion` — your Notion integration token

### 4. Set up Notion database
Create a Notion DB with these columns:

| Column | Type |
|---|---|
| Title | Title |
| Subreddit | Text |
| Pain Point | Text |
| Intent | Select |
| Urgency | Select |
| Tool Mentioned | Text |
| Elvan Angle | Text |
| Score | Number |
| URL | URL |

Connect your n8n integration to the database via Notion → Connections.

### 5. Update the Notion node
In the workflow, update the `Database ID` field with your Notion DB ID (found in the database URL).

### 6. Activate
Hit **Publish** in n8n — the workflow runs every 6 hours automatically.

---

## Customisation

### Change subreddits
Edit the HTTP Request nodes to target different communities. Good additions:
- `r/startups`
- `r/productmanagement`
- `r/CustomerExperience`

### Change keywords
Edit the keyword filter Code node to add/remove terms:
```javascript
const keywords = [
  'nps', 'csat', 'ces', 'net promoter',
  'customer feedback', 'customer satisfaction',
  'feedback tool', 'survey tool', 'churn',
  'customer effort', 'typeform', 'delighted',
  'medallia', 'customer success', 'onboarding survey'
];
```

### Swap LLM
The Basic LLM Chain node supports any n8n-compatible model. To switch to Gemini:
- Add a Google Gemini Chat Model node
- Plug it into the LLM Chain's Model slot
- Disconnect OpenAI

---

## Project structure

```
cx-signal-monitor/
├── README.md
├── workflow/
│   └── cx-signal-monitor.json     # n8n workflow export
├── scripts/
│   ├── flatten-reddit.js          # Code node: flatten Reddit API response
│   ├── keyword-filter.js          # Code node: filter by CX keywords
│   └── parse-llm-output.js        # Code node: parse and structure LLM JSON
├── docs/
│   └── setup-guide.md             # Detailed setup walkthrough
└── screenshots/
    └── notion-output.png          # Sample Notion DB output
```

---

## Author

**Aman Kumar** — AI & Automation Engineer  
[github.com/Mortarion002](https://github.com/Mortarion002) · [LinkedIn](https://linkedin.com/in/aman-kumar-537a73296)