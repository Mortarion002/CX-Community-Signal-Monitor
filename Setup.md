# Setup Guide

## Prerequisites

- n8n installed (local or cloud)
- OpenAI account with API credits
- Notion account

---

## Step 1 — Install n8n

The easiest way is Docker:

```bash
docker run -it --rm \
  --name n8n \
  -p 5678:5678 \
  -v ~/.n8n:/home/node/.n8n \
  docker.n8n.io/n8nio/n8n
```

Then open `http://localhost:5678`

---

## Step 2 — Import the workflow

1. Download `workflow/cx-signal-monitor.json`
2. In n8n → top left menu → **Workflows** → **Import from file**
3. Select the JSON file

---

## Step 3 — Add credentials

### OpenAI
1. n8n → **Credentials** → **New** → search `OpenAI`
2. Paste your API key from [platform.openai.com/api-keys](https://platform.openai.com/api-keys)

### Notion
1. Go to [notion.so/my-integrations](https://www.notion.so/my-integrations)
2. Click **New integration** → name it `n8n`
3. Copy the **Internal Integration Token**
4. In n8n → **Credentials** → **New** → search `Notion`
5. Paste the token

---

## Step 4 — Set up the Notion database

1. Create a new Notion page → **Full page** → **Table**
2. Add these columns:

| Column Name | Notion Type |
|---|---|
| Title | Title (default) |
| Subreddit | Text |
| Pain Point | Text |
| Intent | Select |
| Urgency | Select |
| Tool Mentioned | Text |
| Elvan Angle | Text |
| Score | Number |
| URL | URL |

3. Open the database → top right `...` → **Connections** → find your n8n integration → **Confirm**

---

## Step 5 — Get your Database ID

Open your Notion database in the browser. The URL looks like:
```
https://www.notion.so/yourworkspace/83934ed3902542169bbdb5896f922a0?v=...
```

The Database ID is the 32-character string before `?v=`:
```
83934ed3902542169bbdb5896f922a0
```

Paste this into the **Notion node** → Database field (By ID).

---

## Step 6 — Activate

1. Connect all credentials to their nodes
2. Hit **Publish** in n8n
3. The workflow will run every 6 hours automatically

---

## Troubleshooting

**429 rate limit from OpenAI**
- In the Basic LLM Chain node → Batch Processing → set delay to `3000ms`

**Notion 400 bad request**
- Check column names match exactly (case sensitive)
- Make sure the integration is connected to the database

**Reddit returns empty**
- Reddit blocks requests without a User-Agent header
- In each HTTP node → Headers → confirm `User-Agent: n8n-cx-monitor/1.0` is set

**Posts are irrelevant**
- Tighten the keyword list in `scripts/keyword-filter.js`
- Add more specific terms like `feedback survey`, `nps score`, `csat score`