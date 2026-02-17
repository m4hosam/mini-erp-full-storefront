# Task Plan: Professional Storefront (EN/AR, Dark/Light, Animated)

## Goal
Build a production-grade, bilingual (English/Arabic), responsive e-commerce storefront with polished UI/UX, dark/light theming, and end-to-end integration with `STORE_API_GUIDE.md` APIs.

## Current Phase
Phase 10

## Phases

### Phase 1: Requirements & Discovery
- [x] Capture user requirements and quality bar (professional UI, easy UX, animation, Tailwind + custom CSS)
- [x] Review `STORE_API_GUIDE.md` and extract required storefront/customer flows
- [x] Inspect existing codebase readiness (routing, providers, API, i18n, theme)
- [x] Document findings in `findings.md`
- **Status:** complete

### Phase 2: Architecture & UX Planning
- [x] Define information architecture and navigation model
- [x] Define storefront feature slices (catalog, cart, checkout, tracking, account)
- [x] Define i18n/RTL strategy and dark/light UX behavior
- [x] Define animation and design-system guidelines for consistency
- **Status:** complete

### Phase 3: Foundation Implementation
- [x] Fix i18n bootstrap/resources and add shared translations (EN/AR)
- [x] Establish route map and page shells (home, catalog, product, checkout, track, auth, account)
- [x] Implement global layout polish (header, mobile nav, language switch, theme toggle)
- [x] Add reusable UI primitives for loading/empty/status states
- **Status:** complete

### Phase 4: Store Data Layer (API Integration)
- [x] Create typed DTOs for store, checkout, tracking, orders, addresses
- [x] Implement API modules for `/store/*`, `/me/orders*`, `/me/addresses*`
- [x] Build React Query hooks and query key usage for read/write flows
- [x] Align error normalization with documented API `error.key`
- **Status:** complete

### Phase 5: Core Commerce Flows
- [x] Catalog page: categories, filters, sorting, pagination, search
- [x] Product details page with localized content and add-to-cart
- [x] Cart experience with quantity controls and totals (on checkout page)
- [x] Checkout preview + checkout submit with required `idempotency-key`
- [x] Public order tracking flow
- **Status:** complete

### Phase 6: Customer Account Flows
- [x] Login/signup route pages with existing auth hooks
- [x] My orders page (list view)
- [x] Addresses page (list/create/delete/set-default)
- [x] Enhance account UX depth (order details page, address edit flow)
- **Status:** complete

### Phase 7: Visual Polish, Accessibility, and Performance
- [x] Refine custom CSS theme tokens and visual hierarchy for both modes
- [x] Add purposeful animations (hero reveal, card stagger, motion utilities)
- [x] Validate RTL baseline behavior (direction/language switching)
- [x] Added accessibility foundations (skip-link, focus-visible rings, ARIA labels for key controls)
- [x] Accessibility hardening on major forms/pages (explicit labels, autocomplete hints, ARIA/liveregions, control labels)
- [x] Localize and externalize 403/404 fallback pages for consistency and maintainability
- [x] Improve checkout UX for authenticated users (saved-address selection without guest redirect side effects)
- [x] Performance improvement: debounced catalog search and memoized product cards
- [x] Performance improvement: prefetch product details on product-card hover/focus
- **Status:** in_progress

### Phase 8: Testing, Verification, and Delivery
- [x] Type-check run (`npx tsc -b`)
- [x] Targeted lint run for updated/new storefront files
- [ ] Full-project lint cleanup (pre-existing repo lint debt)
- [ ] Full production build in this environment (blocked by missing optional Rollup binary + restricted network for package install)
- **Status:** in_progress

### Phase 9: Forms Migration to Ant Design + RHF + Zod
- [x] Audit all existing forms and field types used in storefront/account flows
- [x] Integrate Ant Design globally (dependency, provider/theme compatibility)
- [x] Wire React Hook Form + Zod validation for each form surface
- [x] Replace all form inputs/selects/textareas with Ant Design fields
- [ ] Run targeted lint and type-check for modified files (lint done; type-check blocked until `antd` can be installed)
- **Status:** in_progress

### Phase 10: UI/UX Elegance Pass (Animation + Skeleton Loading)
- [x] Audit current loading/motion behavior and identify UX gaps
- [x] Add reusable skeleton components for product grids, details, and list rows
- [x] Add centralized motion utilities for page-enter and interactive polish
- [x] Replace spinner-only loading states on storefront/account pages with contextual skeletons
- [x] Run targeted lint + type-check on touched files and document outcomes
- **Status:** complete

## Key Questions
1. Should checkout require login by policy or continue supporting guest checkout as documented?
2. Should we prioritize full order details and address edit UX next, or product discovery enhancements first?
3. Do you want coupon/discount messaging expanded in UI now or in the next iteration?

## Decisions Made
| Decision | Rationale |
|----------|-----------|
| Reuse existing React + Vite + Tailwind v4 stack | Fastest path with current project setup and dependencies already installed |
| Keep existing axios interceptor/refresh strategy | Already aligned with API auth note (`/customer-auth/refresh` on 401) |
| Introduce feature slices for store/cart/checkout/orders/addresses | Cleaner boundaries and easier iterative delivery |
| Implement bilingual UI via i18next namespaces + localized API field helper | Keeps static/dynamic text consistent in EN/AR |
| Use checkout page as cart + order finalization hub | Reduces flow complexity for initial professional MVP |
| Gate optional account data queries in public pages with `enabled` flags | Prevents guest users from being redirected to login due protected endpoint calls |
| Prefer derived state over effect-driven autofill in checkout | Avoids React cascading render lint violations and improves predictability |
| Debounce catalog search query-parameter updates | Reduces excessive API calls while maintaining responsive filtering UX |
| Move fallback route pages out of router file | Removes inline hardcoded UI, improves i18n coverage, and avoids fast-refresh lint exception |
| Localize auth hook toasts and use shared error handler | Ensures consistent bilingual feedback and removes ad-hoc error formatting |
| Replace spinner-only page loading with contextual skeleton layouts | Reduces perceived wait time and prevents layout shift during data fetches |
| Centralize subtle motion via reusable utility classes (`page-enter`, `hover-lift`) | Keeps animations consistent, tasteful, and easy to maintain across pages |
| Apply skeletons to mutation-driven pending panels (tracking + checkout summary) | Keeps feedback immediate during async actions, not only initial page fetches |

## Errors Encountered
| Error | Attempt | Resolution |
|-------|---------|------------|
| `npm run build` failed with missing `@rollup/rollup-linux-x64-gnu` | 1 | Documented environment dependency issue; validated via `npx tsc -b` and targeted lint instead |
| `react-hooks/set-state-in-effect` in checkout autofill implementation | 1 | Replaced effect-based state synchronization with derived values and conditional inputs |
| `npm i -D @rollup/rollup-linux-x64-gnu` failed (`EAI_AGAIN`) | 1 | Network/DNS to npm registry unavailable in this environment; build blocker remains external |
| `npm run build` retry after attempted install still fails missing Rollup binary | 2 | Confirms unresolved external dependency problem in current environment |
| `npm i antd` failed (`EAI_AGAIN`) | 1 | Network/DNS to npm registry unavailable; dependency added to `package.json` but not installable in this environment |
| `npx tsc -b` fails with `Cannot find module 'antd'` | 1 | Expected until `antd` is installed; targeted lint for modified files passes |

## Notes
- Source of truth for API contracts: `STORE_API_GUIDE.md`.
- A substantial storefront implementation is now in place; remaining work is polish depth and full-environment build/lint cleanup.
