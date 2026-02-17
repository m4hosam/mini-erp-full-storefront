# Task Plan: Professional Storefront (EN/AR, Dark/Light, Animated)

## Goal
Build a production-grade, bilingual (English/Arabic), responsive e-commerce storefront with polished UI/UX, dark/light theming, and end-to-end integration with `STORE_API_GUIDE.md` APIs.

## Current Phase
Phase 2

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
- **Status:** in_progress

### Phase 3: Foundation Implementation
- [ ] Fix i18n bootstrap/resources and add shared `common` translations (EN/AR)
- [ ] Establish route map and page shells (home, catalog, product, cart/checkout, track, auth, account)
- [ ] Implement global layout polish (header, mobile nav, language switch, theme toggle)
- [ ] Add reusable UI primitives for loading/empty/error states
- **Status:** pending

### Phase 4: Store Data Layer (API Integration)
- [ ] Create typed DTOs for store, checkout, tracking, orders, addresses
- [ ] Implement API modules for `/store/*`, `/me/orders*`, `/me/addresses*`
- [ ] Build React Query hooks and key usage for read/write flows
- [ ] Implement robust API error handling and user-friendly message mapping
- **Status:** pending

### Phase 5: Core Commerce Flows
- [ ] Catalog page: categories, filters, sorting, pagination, search
- [ ] Product details page with localized content and CTA to cart
- [ ] Cart experience with quantity controls and totals
- [ ] Checkout preview + checkout submit with required `idempotency-key`
- [ ] Public order tracking flow
- **Status:** pending

### Phase 6: Customer Account Flows
- [ ] Login/signup UX integration and route guards
- [ ] My orders list + order details
- [ ] Address management CRUD + set-default
- [ ] Profile/logout UX consistency
- **Status:** pending

### Phase 7: Visual Polish, Accessibility, and Performance
- [ ] Refine custom CSS theme tokens and visual hierarchy for both modes
- [ ] Add purposeful animations (hero reveal, card stagger, skeleton transitions)
- [ ] Validate RTL mirroring and Arabic typography readability
- [ ] Improve accessibility (focus states, contrast, keyboard navigation, reduced motion)
- [ ] Optimize loading states and perceived performance
- **Status:** pending

### Phase 8: Testing, Verification, and Delivery
- [ ] Verify all required API flows against `STORE_API_GUIDE.md`
- [ ] Run lint/build and fix issues
- [ ] Perform responsive QA (mobile/tablet/desktop)
- [ ] Confirm EN/AR parity + dark/light parity
- [ ] Final delivery summary with known limitations
- **Status:** pending

## Key Questions
1. Should checkout require login by policy or continue supporting guest checkout as documented?
2. Do we keep all customer account pages inside storefront routes or separate a dedicated account section?
3. Which pages should be prioritized for first release if API or time constraints emerge?

## Decisions Made
| Decision | Rationale |
|----------|-----------|
| Reuse existing React + Vite + Tailwind v4 stack | Fastest path with current project setup and dependencies already installed |
| Keep the existing axios interceptor/refresh strategy | Already aligned with API auth note (`/customer-auth/refresh` on 401) |
| Treat this as storefront-first implementation, not ERP admin UI | User goal is customer-facing e-commerce experience |
| Plan in phases before coding | Explicit user requirement and reduces rework for a large multi-feature scope |

## Errors Encountered
| Error | Attempt | Resolution |
|-------|---------|------------|
| None so far | 1 | N/A |

## Notes
- Source of truth for API contracts: `STORE_API_GUIDE.md`.
- Existing structure is scaffold-level; most storefront routes/pages still need implementation.
- Prioritize UX quality and maintainable feature-sliced code organization.
