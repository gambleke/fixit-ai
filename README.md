# FixIt AI - Final Project

FixIt AI is a Next.js technical-support app that sends a user's issue through a bounded chain of specialist agents. A local troubleshooting knowledge tool supplies safe procedures. The app shows the agent handoffs, tool result, reviews, revision decision, and stopping reason in the chat.

## Links

- GitHub repository: https://github.com/gambleke/fixit-ai
- Production chat: https://fixit-ai-murex.vercel.app/

[Scientific report](submission/FixItAI_Final_Report.pdf) | [LaTeX source](submission/FixItAI_Final_Report.tex)

## Agent workflow

1. **Knowledge Tool** ranks matching records in `data/troubleshooting.json`.
2. **Diagnostician** classifies the issue and lists missing context.
3. **Solution Planner** drafts a first reversible diagnostic check and its expected observation.
4. **Safety Reviewer** rejects unsafe drafts.
5. **Critic** checks relevance, actionability, and the follow-up question.
6. **Revision Agent** revises once when a critical gap remains.
7. **Coordinator** stops on a passed review, a clarification need, a hazard, a model failure, or the one-revision cap.

Normal Gemini mode uses four distinct model roles; when critique requests a revision, it uses a fifth. The deterministic local path remains available without a Gemini key or after a model/tool failure. It performs keyword retrieval and a hazard check and returns an honest clarification when no procedure matches. No device commands are executed.

## Requirements and dependencies

- Node.js 22.12 or newer
- npm
- Next.js 16.5.1
- React and React DOM 19.3.0
- `@google/genai` 2.32 or newer
- ESLint 9, `eslint-config-next` 16.5.1, Tailwind 4, and `@tailwindcss/turbopack`

The package also retains Axios and Express from the starter checkout; the FixIt AI app itself does not call them.

## Run locally

```bash
git clone https://github.com/gambleke/fixit-ai.git
cd fixit-ai
npm ci
Copy-Item .env.example .env.local
# Put your key in .env.local as GEMINI_API_KEY=... (server-side only)
npm run dev -- --webpack -p 3011
```

Open http://localhost:3011. The app falls back to the local workflow if no key is configured. To exercise offline recovery explicitly, set `FIXIT_MOCK_AI=1` in `.env.local`.

## Verify

```bash
npm test
npm run lint
npm run build
```

`GET /api/diagnose` reports backend and fallback readiness. `POST /api/diagnose` accepts `{ "messages": [{"role":"user","text":"..."}] }`. Invalid role order, empty messages, user messages over 3,000 characters, assistant replies over 5,000 characters, or more than 21 transcript entries are rejected with HTTP 400. Responses include `reply`, `mode`, `events`, `revisions`, and `stoppedBy`.

The checked-in deterministic suite has 13 passing cases for normal retrieval, malformed input, clarification, hazard escalation, Gemini failure, knowledge-tool failure, successful handoffs, one-revision termination, and prevention of keyword false matches. It uses scripted model responses for agent-path tests; it does not claim that a live Gemini call was exercised.

## Vercel deployment

Import `gambleke/fixit-ai` in Vercel and select the repository root. Add `GEMINI_API_KEY` and (optionally) `GEMINI_MODEL` as server-side project environment variables. Do not use a `NEXT_PUBLIC_` variable for the key. Deploy, then test `/api/diagnose` and submit a normal question, an invalid request, and an offline-mode request. Check the reported mode as well as the HTTP status.

## Privacy and limitations

- Chat history is held in browser memory and clears on refresh.
- Messages are sent to Google Gemini when the server has a key. The user-facing page warns users not to enter passwords, keys, or personal data.
- Server trace summaries omit raw prompts, API keys, and identifiers.
- The local knowledge base covers a small set of common support categories and uses keyword retrieval. Keyword matching is not a validated diagnostic model.
- The critique and safety roles share the configured Gemini model; they are role-specific prompts, not independent models.
- The live endpoint supports local recovery. See submission/api-smoke-run.txt for observed modes.

## Project files

- `app/`: Next.js chat interface and API route
- `lib/workflow.js`: agent chain, validation, safety gate, retrieval, and recovery
- `data/troubleshooting.json`: local tool data
- `tests/workflow.test.js`: deterministic tests
- `logs/sanitized-agent-trace.json`: representative trace output from the local/scripted harness
- `submission/FixItAI_Final_Report.tex` and `.pdf`: scientific report source and compiled report
- `submission/demo-script.md`: classroom demo outline

## AI-use disclosure

AI assistance was used to help design and refine the JavaScript workflow, build deterministic test cases, and draft the report and setup materials. The developer should review and be able to explain the submitted code, test results, and limitations in the classroom presentation.

