# CLAUDE.md - LumiLink Frontend Guide

## 🚀 Commands
```bash
npm run dev              # Dev server (port 8080)
npm run build           # Production build
npm test                # Unit tests
npm run lint:fix        # Fix linting
```

## 🏗️ Stack
- React 18 + TypeScript + Vite
- Material-UI + shadcn/ui + TailwindCSS
- Redux Toolkit + React Query
- Vitest + Playwright

## ⚠️ Critical Rules

### 1. TypeScript
- **NEVER use `any`** - Use generics or `unknown`
- Strict mode always on

### 2. React Patterns
- **No infinite loops** - Check useEffect dependencies
- **No `window.location.reload()`** - Update state instead
- **Max 300 lines/component** - Split large components

### 3. Performance (React 18+)
```javascript
// ALWAYS use for data fetching
const [isPending, startTransition] = useTransition();
startTransition(() => fetchData());

// Defer expensive renders
const deferredValue = useDeferredValue(expensiveData);

// Lazy load routes
const Page = lazy(() => import("./Page"));
```

### 4. Testing
- Test with real browser (Playwright)
- Mock all lazy components in tests
- Clean up after tests

## 🎯 Core Principles

### UI Philosophy: NEVER BLOCK
1. Render structure immediately
2. Show skeletons for loading data
3. Use Suspense boundaries
4. Each component loads independently

### Code Quality
1. KISS - Simple first
2. SOLID - Single responsibility
3. No magic numbers/strings
4. Handle errors gracefully

## 🔑 Environment
- `VITE_API_URL` - Backend API
- `VITE_SUPABASE_URL` - Supabase URL
- `VITE_SUPABASE_ANON_KEY` - Supabase key

## 📁 Structure
```
src/
├── components/     # Reusable UI
├── pages/         # Route pages
├── services/      # API layer
├── hooks/         # Custom hooks
└── store/         # Redux store
```

## ✅ Checklist
- [ ] No `any` types
- [ ] No blocking UI
- [ ] Components < 300 lines
- [ ] Tests pass
- [ ] Lint clean

---
**Test Account**: test@example.com / Test123