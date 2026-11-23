# Project Rules

`src/
├── app/                 # routes, layouts, providers (thin, no logic)
├── features/
│   └── billing/
│       ├── components/
│       ├── hooks/
│       ├── api/         # queries, mutations, server actions
│       ├── schemas/     # zod types
│       ├── billing.test.tsx
│       └── index.ts     # public API only
├── components/ui/       # design-system primitives (shared)
├── lib/                 # framework-agnostic utils, clients
├── hooks/               # shared hooks only
└── config/`
