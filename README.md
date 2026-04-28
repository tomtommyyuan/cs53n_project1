# Adaptive Study Planner & Concept Analyzer

A non-chatbot, structured learning system that takes in course materials and time constraints, and outputs a prioritized, time-optimized study plan with concept-level guidance.

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Add your OpenAI API key

Create a `.env.local` file in the project root (or edit the existing one):

```
OPENAI_API_KEY=sk-your-key-here
```

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## How It Works

1. **Upload** — Drop a PDF of lecture notes, slides, or a syllabus. The system extracts text and uses GPT to identify topics, concepts, and importance scores.
2. **Configure** — Review extracted topics, adjust your confidence per topic with sliders, pick your exam type, and enter your total available study time.
3. **Plan** — Get a prioritized study plan with time allocations, a pie chart breakdown, and must-cover vs. optional tags. Optionally upload a problem set for ranked problem analysis.

## Tech Stack

- **Next.js 16** (App Router, Turbopack)
- **Tailwind CSS v4** + **shadcn/ui**
- **OpenAI API** (GPT-5.4) for topic extraction and problem analysis
- **pdf-parse** for PDF text extraction
- **Recharts** for data visualization
