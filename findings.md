# Findings & Decisions

## Requirements
- Build a very professional, easy-to-use e-commerce storefront.
- Use `STORE_API_GUIDE.md` as API contract source.
- Use Tailwind + custom CSS.
- Include strong UI/UX with animations.
- Support 2 languages: English and Arabic (including RTL behavior).
- Support both dark and light modes.
- Plan thoroughly before implementation.

## Research Findings
- Existing stack already supports the needed architecture: React + TypeScript + Tailwind v4 + React Query + Zustand + React Router + i18next.
- `STORE_API_GUIDE.md` endpoints were implemented for core customer storefront flows:
  - `/store/categories`, `/store/products`, `/store/products/:id`, `/store/track`
  - `/store/checkout/preview`, `/store/checkout` (with `idempotency-key`)
  - `/me/orders`, `/me/orders/:orderNumber`
  - `/me/addresses`, `/me/addresses/:id`, `/me/addresses/:id/set-default`
- API error contract in docs uses `error.key`; normalization logic needed adaptation to map `key` into `messageKey`.
- Existing router and layout were minimal; implemented full route map and page structure.
- Existing i18n config had empty resources; corrected and expanded with `common` + `store` namespaces in EN/AR.
- Existing theme provider already persisted dark/light/system; integrated UI toggles in header.
- Public checkout must not eagerly call protected `/me/addresses`; otherwise axios refresh interceptor may redirect guests to `/login`.
- Account UX depth can be implemented cleanly with current APIs by adding:
  - Order details route via `/me/orders/:orderNumber`
  - Inline address update via `PATCH /me/addresses/:id`
  - Optional saved-address selection in checkout for authenticated users
- Installing missing build dependencies from npm is currently blocked by environment DNS/network (`EAI_AGAIN` on `registry.npmjs.org`).
- Main accessibility gaps were in placeholder-only forms; explicit labels and autocomplete attributes significantly improved keyboard/screen-reader usability.
- Catalog filtering was issuing API calls on every keystroke; debounced URL param updates reduce request pressure and improve perceived performance.
- Router fallbacks (403/404) were still hardcoded and embedded in router config; extracting localized page components improves consistency and removes special lint exception.
- Auth hooks had hardcoded English success/error toasts; moving them to i18n + centralized error handler keeps behavior consistent across locales.
- Current forms in login/register/track/checkout/addresses are implemented with local `useState` controlled inputs and native HTML elements.
- `react-hook-form`, `zod`, and `@hookform/resolvers` are already present in dependencies; `antd` is not currently installed.
- Existing auth Zod schema (`src/features/auth/schemas/auth.schema.ts`) is present but not wired into UI pages.
- Checkout and addresses pages include multiple form surfaces (main checkout form, create address form, inline edit form) that all need migration for consistency.
- App provider stack currently includes i18n/query/theme/sonner; Ant Design should be introduced via `ConfigProvider` there to keep RTL and theme behavior centralized.
- Native fields have now been replaced with Ant Design components in login/register/track/checkout/addresses and catalog filters.
- Validation is now wired through `react-hook-form` + Zod schemas for auth, track-order, checkout, and addresses forms.

## Technical Decisions
| Decision | Rationale |
|----------|-----------|
| Keep feature-sliced architecture (`store`, `cart`, `checkout`, `orders`, `addresses`, `auth`) | Clear ownership boundaries and scalable maintenance |
| Use React Query for server data + mutations | Consistent with existing setup and cache strategy |
| Use Zustand persisted cart store | Supports smooth guest shopping and session continuity |
| Implement localization helper for API bilingual fields | Avoid repeated language branching in UI components |
| Build checkout page as cart + form + preview + submit | Reduces navigation friction and keeps conversion flow simple |
| Add custom visual utilities (`hero-shell`, `brand-orb`, `animate-fade-up`) | Delivers a more premium UI than generic utility-only styling |
| Use derived values instead of effect-driven form synchronization in checkout | Keeps React hooks lint-compliant (`react-hooks/set-state-in-effect`) and avoids cascading renders |
| Add skip-link + focus-visible styles + ARIA labels for key controls | Provides practical accessibility baseline while broader audit remains pending |
| Memoize `ProductCard` and add async image decoding | Minor rendering and image decode improvements on dense catalog grids |
| Prefetch product details on product-card hover/focus | Makes product-page navigation feel faster with low implementation risk |
| Standardize phone inputs with `type=\"tel\"` and `inputMode=\"tel\"` | Improves mobile keyboard behavior and form UX for common phone-based flows |
| Migrate all form fields to Ant Design components while using React Hook Form + Zod for validation | Meets user requirement and standardizes form UX/validation behavior across storefront/account flows |

## Issues Encountered
| Issue | Resolution |
|-------|------------|
| `npm run build` fails in this environment due missing optional Rollup binary (`@rollup/rollup-linux-x64-gnu`) | Logged as environment/dependency issue; validated correctness with `npx tsc -b` and targeted lint |
| Full-project lint includes substantial pre-existing `no-explicit-any` violations outside new storefront scope | Scoped lint validation to updated/new storefront files |
| Attempt to install missing Rollup binary failed with `EAI_AGAIN` | External network/DNS limitation in this environment; cannot self-resolve without connectivity |
| Attempt to install `antd` failed with `EAI_AGAIN` | External network/DNS limitation; dependency referenced in code and `package.json` but not installed locally |
| Type-check now fails on unresolved `antd` imports | Expected until `antd` is installed in this environment |

## Resources
- `STORE_API_GUIDE.md`
- `src/lib/api/axios-instance.ts`
- `src/lib/i18n/config.ts`
- `src/lib/i18n/localize.ts`
- `src/app/router.tsx`
- `src/components/layout/header.tsx`
- `src/components/layout/app-layout.tsx`
- `src/features/store/api/store-api.ts`
- `src/features/checkout/api/checkout-api.ts`
- `src/features/orders/api/orders-api.ts`
- `src/features/addresses/api/addresses-api.ts`
- `src/features/cart/stores/cart-store.ts`
- `src/features/checkout/pages/checkout-page.tsx`
- `src/features/store/pages/home-page.tsx`
- `src/features/store/pages/catalog-page.tsx`
- `src/features/store/pages/product-page.tsx`
- `src/features/store/pages/track-order-page.tsx`
- `src/features/orders/pages/my-orders-page.tsx`
- `src/features/addresses/pages/my-addresses-page.tsx`
- `src/locales/en/common.json`
- `src/locales/ar/common.json`
- `src/locales/en/store.json`
- `src/locales/ar/store.json`

## Visual/Browser Findings
- Visual direction implemented with atmospheric gradients, soft glass surfaces, and staggered reveal animations.
- Responsive structure implemented for mobile/desktop header behavior with a collapsible mobile menu.
- RTL behavior is wired via i18n language switching and `dir` updates.

---
*Update this file after every 2 view/browser/search operations*
*This prevents visual information from being lost*

## 2026-02-17 UI/UX Enhancement Audit (Current Request)
- Existing loading UX relies primarily on `LoadingState` spinner component across catalog/product/home/orders/addresses pages.
- Existing motion utilities are present (`animate-fade-up`, hero visual shells), but animation behavior is page-specific and not standardized for loading transitions.
- Immediate opportunity: introduce reusable skeleton components (card/list/text blocks) and replace spinner-only loading on key storefront/account surfaces.
- Immediate opportunity: add subtle, centralized page transition and hover/focus micro-interactions while respecting reduced-motion preferences.
- Product/loading audit details:
  - `home-page`, `catalog-page`, `product-page`, `my-orders-page`, `order-detail-page`, and `my-addresses-page` currently use blocking spinner loading rather than layout-preserving skeletons.
  - Existing visual language already supports richer motion (`animate-fade-up`, gradients, hover transitions), so introducing shared `page-enter` and `hover-lift` utilities is low-risk and consistent.
  - `checkout`, `track-order`, and auth pages already have stronger form UX patterns; they primarily need consistent page-entry animation for cohesion.

## 2026-02-17 UI/UX Enhancement Implementation Notes
- Added reusable skeleton compositions in `src/components/common/skeletons.tsx`:
  - `ProductGridSkeleton`
  - `ProductDetailsSkeleton`
  - `ListSkeleton`
  - `OrderDetailSkeleton`
- Replaced spinner-only loading with contextual skeletons in:
  - Home featured products (`home-page`)
  - Catalog grid (`catalog-page`)
  - Product details (`product-page`)
  - Orders list/details (`my-orders-page`, `order-detail-page`)
  - Addresses list (`my-addresses-page`)
- Added shared motion utilities in `src/index.css`:
  - `page-enter` for page-level reveal
  - `hover-lift` for subtle card/button elevation
  - `skeleton` + `skeleton-surface` with shimmer animation
- Applied cohesive page-enter motion to checkout, tracking, login, and register pages for consistent navigation feel.
- Continuation audit (phase 10 follow-up):
  - Track-order result panel currently jumps directly from empty state to loaded state, with no intermediate skeleton while `trackMutation.isPending`.
  - `ProtectedRoute` uses a hardcoded loading string and does not reuse the app's polished loading UX patterns.
  - `LoadingState` component is currently unused after skeleton migration, so reusing it in auth-gate loading avoids dead code and improves consistency.
- Continuation implementation (pending-state polish):
  - Added `TrackOrderResultSkeleton` and `CheckoutSummarySkeleton` to cover mutation-pending feedback states.
  - Track-order page now displays a structured result skeleton while tracking request is pending.
  - Checkout totals panel now displays a summary skeleton while preview calculation is pending.
  - Protected route loading now reuses localized `LoadingState` instead of hardcoded text.
