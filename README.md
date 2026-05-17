# OSS Quick Start

**AI-powered assistant that analyzes any open-source GitHub repository and generates a developer-friendly onboarding guide.**

Built with Next.js, Tailwind CSS, and Anthropic Claude AI.

---

## Features

- **Project Overview** — tech stack, language breakdown, and project summary
- **Quick Start** — local setup instructions extracted from README, package.json, Makefile, etc.
- **Current Issues Analysis** — open issues grouped by type (bug, feature, good first issue)
- **Where You Can Help** — beginner-friendly issues and areas lacking tests or docs
- **Active Contributors** — top contributors with their focus areas

---

## Tech Stack

- **Frontend:** Next.js 16 (App Router) + Tailwind CSS v4
- **Backend:** Next.js API Routes
- **AI:** Anthropic Claude API (`claude-sonnet-4-20250514`)
- **Data:** GitHub REST API

---

## Getting Started

### Prerequisites

- Node.js 18+
- [Anthropic API Key](https://console.anthropic.com/)
- (Optional) GitHub Token for higher rate limits

### Installation

```bash
git clone https://github.com/Madinkaa/oss-quick-start.git
cd oss-quick-start
npm install
```

### Environment Variables

Create a `.env.local` file:

```env
ANTHROPIC_API_KEY=your_anthropic_api_key_here
GITHUB_TOKEN=your_github_token_here
```

> **Note:** `GITHUB_TOKEN` is optional, but recommended. Without it, you're limited to 60 GitHub API requests/hour. With a token, the limit is 5,000/hour.

### Run locally

```bash
npm run dev
```

The app runs at **http://localhost:3456**

---

## Deployment

### Vercel (Recommended)

1. Push this repo to GitHub
2. Import it on [Vercel](https://vercel.com)
3. Add `ANTHROPIC_API_KEY` and `GITHUB_TOKEN` as environment variables
4. Deploy

---

## Project Structure

```
app/
  page.tsx              # Main UI
  layout.tsx            # Root layout
  globals.css           # Global styles + animations
  api/analyze/route.ts  # API route: fetches GitHub data + calls Claude
components/
  GuideRenderer.tsx     # Markdown renderer with syntax highlighting
  LoadingSteps.tsx      # Animated loading indicator
  ThemeProvider.tsx     # Dark mode provider
lib/
  github.ts             # GitHub API fetcher functions
  claude.ts             # Claude API wrapper
```

---

## License

MIT

---

Built by [Madinkaa](https://github.com/Madinkaa)
