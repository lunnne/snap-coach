# 정신차려앱 Project Guidance

## Product Boundaries
- Build a minimal personal pattern-tracking and AI coaching app.
- The AI coach is named `호코치`.
- This is not a todo app, medical diagnosis app, or therapy replacement.
- Initial scope excludes authentication, database persistence, charts, and agent behavior.

## Repository Structure
- `apps/web`: Next.js App Router frontend with TypeScript and Tailwind CSS.
- `apps/api`: FastAPI backend managed with `uv`.
- Prepare configuration for Supabase/PostgreSQL and OpenAI, but do not connect services until explicitly requested.

## Design Direction
- Korean UI copy.
- Warm white, mobile-first, extremely minimal interface.
- Use whitespace and one softly pulsing glowing dot as the main visual signal.
- Avoid dashboards, excessive cards, gradients, decorative UI, and meditation-style visual language.

## Engineering Defaults
- Keep dependencies minimal.
- Prefer typed configuration and explicit environment variables.
- Keep secrets out of the repository; document placeholders in `.env.example` files.
- Treat OpenAI and Supabase settings as configuration only until integration is explicitly requested.
- Preserve accessible semantics and reduced-motion behavior in the ambient interface.
- Keep changes scoped to the MVP behavior requested.
- Verify both apps locally before handing off runnable changes.
