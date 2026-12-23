# Samyak Jain Portfolio

Personal developer portfolio for Samyak Jain, a Computer Science student at Newton School of Technology. Built with Next.js 15, React 19, TypeScript, Tailwind CSS, and Google Gemini.

Live site: https://samyak-jain-portfolio-six.vercel.app

## Features

- Portfolio home (`/`): hero introduction, hackathon and open-source participation cards, categorized 35-skill matrix (Python and JavaScript under Languages) with orbit view, featured live projects, secondary engineering builds, and GitHub profile link.
- Printable resume (`/resume`): single-page, ATS-friendly layout with a print/save-as-PDF button driven by the same structured data in `src/data/portfolio.ts`.
- Grounded AI assistant (`/api/ask`): slide-over drawer where visitors and recruiters can ask questions about skills, deployed projects, and participation. Responses are constrained to verified portfolio data and use server-side multi-model failover through `@google/genai` (`gemini-4-hydrogen` -> `gemini-3.5-flash-lite` -> `gemini-4-argon` -> `gemini-4-neon`).

## Featured Projects

| Project | Description | Link |
| --- | --- | --- |
| Clear Air Window | Campus cricket winter smog decision dashboard for Delhi NCR with official Indian CPCB NAQI classification, interactive AQI heatmaps, 24 to 48 hour ML forecasting, and AI Captain's Briefing on AWS Lambda, DynamoDB, EventBridge, and Amplify. | https://github.com/samyak-jain-dev/clear-air-window |
| SkillGapAI | Career intelligence platform with resume ingestion, ATS benchmark radar, and resume studio (Next.js 15, Prisma, PostgreSQL, Gemini AI). | https://skill-gap-analyzer-eight-ashen.vercel.app |
| LLM Pipeline Explorer | Interactive teaching app visualizing tokenization, embeddings, attention layers, and token generation. | https://llm-pipeline-explorer-eta-five.vercel.app |
| Food with Health | Nutrition and everyday wellness web app deployed on Vercel. | https://new-beginning-wheat.vercel.app |

Additional builds documented on the site include AdaptiveAI (NetworkX DAG knowledge-gap engine with FastAPI and RAG Gemini tutor), PARAMPARA (SIH 2026 oral heritage archive with WebRTC recording and Leaflet maps), and Digital Detective (Python system diagnostic CLI).

## Tech Stack

- Framework: Next.js 15 (App Router), React 19, TypeScript 5.7
- Styling: Tailwind CSS 3.4, Poppins & Plus Jakarta Sans (`next/font/google`)
- AI Integration: `@google/genai` (Google AI Studio, server-side route handler)
- Deployment: Vercel

## Project Structure

```text
src/
├── app/
│   ├── api/ask/route.ts       # POST endpoint for the portfolio AI assistant
│   ├── resume/page.tsx        # Printable ATS resume view
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── AiAssistantDrawer.tsx  # Slide-over Gemini Q&A drawer
│   ├── ContactFooter.tsx
│   ├── GitHubSection.tsx
│   ├── HeroSection.tsx
│   ├── Navbar.tsx
│   ├── ParticipationSection.tsx
│   ├── PortfolioClient.tsx
│   ├── ProjectLivePreview.tsx
│   ├── ProjectsSection.tsx
│   ├── ResumePrintButton.tsx
│   └── SkillsSection.tsx
├── data/
│   └── portfolio.ts           # Single source of truth for profile, skills, projects, and participation
└── lib/
    └── gemini.ts              # Gemini client with timeout and multi-model failover
```

## Getting Started

### Prerequisites

- Node.js 20+ and npm
- A Google AI Studio API key from https://aistudio.google.com/apikey (only required for the `/api/ask` AI assistant; the rest of the site runs without it)

### Installation

```bash
git clone https://github.com/samyak-jain-dev/samyak-portfolio.git
cd samyak-portfolio
npm install
```

### Environment Setup

Copy `.env.example` to `.env.local` and set your key:

```bash
cp .env.example .env.local
```

```env
GEMINI_API_KEY=your_google_ai_studio_api_key_here
```

`GEMINI_API_KEY` is read strictly on the server in `src/lib/gemini.ts` and is never exposed to the browser.

### Run Locally

```bash
npm run dev
```

Open http://localhost:3000 for the portfolio and http://localhost:3000/resume for the printable resume.

## Scripts

| Command | Action |
| --- | --- |
| `npm run dev` | Start the Next.js development server on port 3000 |
| `npm run build` | Build the production bundle |
| `npm run start` | Serve the production build on port 3000 |
| `npm run lint` | Run Next.js ESLint checks |

## Deployment

Deploy on Vercel by importing this repository and adding `GEMINI_API_KEY` under Project Settings > Environment Variables.

## Contact

- GitHub: https://github.com/samyak-jain-dev
- Email: ritujain8638@gmail.com
