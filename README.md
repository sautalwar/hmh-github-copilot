# HMH Assessment Platform — GitHub Copilot Training Demo

A realistic EdTech student assessment and scoring platform used for GitHub Copilot training demos.

## Quick Start

```bash
npm install
npm run build
npm run dev
```

## Commands

| Command | Description |
|---------|-------------|
| `npm run build` | Compile TypeScript |
| `npm run dev` | Run in development mode |
| `npm test` | Run all tests |
| `npm run test:single -- scoring` | Run a single test file |
| `npm run lint` | Run ESLint |

## Project Structure

```
src/
├── models/          # Data models (Student, Assessment, Score)
├── services/        # Business logic (scoring, grading, analytics)
├── routes/          # Express API routes
├── utils/           # Helper functions
├── __tests__/       # Unit tests
└── index.ts         # Application entry point
```

## Training Sessions

This repo supports four GitHub Copilot training sessions:

1. **PR & Code Review** — Use Copilot for code completion, Chat for code explanation, PR summaries
2. **Pipeline & CI/CD** — Build GitHub Actions workflows, convert pipelines
3. **Jira + Copilot** — Commit messages with Jira keys, PR descriptions, traceability
4. **Legacy Modernization** — Repo triage, documentation generation, dependency updates

## Architecture

The platform follows a layered architecture:
- **Routes** handle HTTP requests and validation
- **Services** contain business logic (scoring algorithms, grade calculations)
- **Models** define TypeScript interfaces and Zod schemas
- **Utils** provide shared helper functions
