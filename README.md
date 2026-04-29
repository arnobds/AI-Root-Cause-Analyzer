# 🔍 AI Root Cause Analyzer

An AI-powered DevOps incident analyzer built with Node.js + Express and Llama 3 via Groq. Paste logs, metrics, and error traces — get root cause analysis and fix steps in seconds.

## Features

- 📋 Accepts logs, stack traces, metrics, and alerts as input
- ⚡ Identifies root cause with confidence score
- 🛠 Suggests step-by-step immediate remediation
- 🛡 Recommends prevention based on incident patterns
- 🎯 Severity classification: CRITICAL / HIGH / MEDIUM / LOW
- 🧪 4 built-in sample incidents to try instantly
- 💸 **100% free** — uses Groq's free API tier (no credit card needed)

## Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/ai-root-cause-analyzer.git
cd ai-root-cause-analyzer
```

### 2. Install dependencies
```bash
npm install
```

### 3. Get a free Groq API key
1. Go to [console.groq.com](https://console.groq.com)
2. Sign up for free — no credit card needed
3. Click **API Keys** → **Create API Key**
4. Copy your key (starts with `gsk_...`)

### 4. Set your API key
```bash
cp .env.example .env
```
Open `.env` in any text editor and replace `your_groq_api_key_here` with your actual key:
```
GROQ_API_KEY=gsk_xxxxxxxxxxxxxxxx
PORT=3000
```

### 5. Run
```bash
npm start
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

For dev with auto-reload:
```bash
npm run dev
```

## Deploy for free

**Railway:** New Project → Deploy from GitHub → add `GROQ_API_KEY` env var → done.

**Render:** New Web Service → connect repo → build: `npm install` → start: `node server.js` → add `GROQ_API_KEY` env var → deploy.

## Project Structure

```
ai-root-cause-analyzer/
├── server.js        # Express server + Groq API proxy
├── public/
│   └── index.html   # Frontend (single file, no build step)
├── package.json
├── .env.example
├── .gitignore
└── README.md
```

## Tech Stack
- **Backend:** Node.js, Express
- **AI:** Llama 3 70B via [Groq](https://groq.com) (free tier)
- **Frontend:** Vanilla HTML/CSS/JS — no framework, no build step

## Security
Your API key lives only in `.env` on your server — never exposed to the browser.

## License
MIT
