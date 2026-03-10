# Copilot Instructions for HMH Assessment Platform

## Project Context
This is an EdTech student assessment and scoring platform built with Node.js, TypeScript, and Express. It handles student data, assessment scoring, grade calculations, and performance analytics for K-12 curriculum.

## Build & Test
- Build: `npm run build`
- Test all: `npm test`
- Test single file: `npm run test:single -- <pattern>`
- Lint: `npm run lint`
- Dev server: `npm run dev`

## Architecture
- **Layered architecture**: Routes → Services → Models
- **Validation**: Zod schemas in `src/models/` validate all input
- **Scoring**: Core logic in `src/services/scoring.ts` — pure functions, no side effects
- **Analytics**: Trend analysis and knowledge gap detection in `src/services/analytics.ts`

## Conventions
- Use Zod for runtime validation, TypeScript for compile-time types
- All API routes return JSON
- Service functions are pure — no database or HTTP calls
- Test files go in `src/__tests__/` with `.test.ts` suffix
- Use `express.Router()` for route modules
