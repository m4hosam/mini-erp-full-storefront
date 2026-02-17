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
- Project stack already includes `react@19`, `vite`, `typescript`, `tailwindcss@4`, `@tanstack/react-query`, `zustand`, `react-router-dom`, `react-i18next`, and `sonner`.
- `STORE_API_GUIDE.md` defines storefront/public endpoints (`/store/categories`, `/store/products`, `/store/products/:id`, `/store/checkout`, `/store/checkout/preview`, `/store/track`) and authenticated endpoints (`/me/orders*`, `/me/addresses*`, `/customer-auth/*`).
- API responses are wrapped in `{ data, error }`; paginated responses use `{ items, meta }`.
- Checkout requires header `idempotency-key`.
- Existing `axiosInstance` already uses `withCredentials: true` and refresh-on-401/403 flow.
- Existing router has no storefront pages yet (`children: []` under `/`).
- Existing i18n config is incomplete: resources are currently empty objects, so translations will not resolve correctly.
- Existing theme provider supports `light | dark | system` and persists to localStorage.
- Locale files currently include only `auth.json` in EN/AR; a shared `common` namespace is missing.
- Query key factory already includes `storeCategories` and `storeProducts` keys, which can be reused.

## Technical Decisions
| Decision | Rationale |
|----------|-----------|
| Keep feature-sliced architecture (`features/store`, `features/cart`, `features/checkout`, `features/orders`, `features/addresses`) | Clear ownership boundaries and scalable maintenance |
| Use React Query for all server state and mutations | Existing setup already present and consistent with current code |
| Keep cart state in Zustand with local persistence | Best UX for guest + logged-in continuity and fast interaction |
| Use i18next namespaces (`common`, `store`, `checkout`, `auth`, `orders`, `addresses`) | Prevent oversized translation files and simplify ownership |
| Implement RTL via `dir` + logical spacing utilities + targeted CSS overrides | Ensures Arabic layout parity without duplicating components |
| Use custom CSS tokens on top of Tailwind utility system | Enables professional visual identity while preserving implementation speed |

## Issues Encountered
| Issue | Resolution |
|-------|------------|
| Skill session catchup produced no explicit output | Treated as clean state; proceeded with normal planning initialization |

## Resources
- `STORE_API_GUIDE.md`
- `package.json`
- `src/app/router.tsx`
- `src/lib/api/axios-instance.ts`
- `src/lib/i18n/config.ts`
- `src/app/providers/theme-provider.tsx`
- `src/index.css`
- `src/locales/en/auth.json`
- `src/locales/ar/auth.json`

## Visual/Browser Findings
- No browser/image inspection performed in this session.
- The current UI surface is largely scaffolded and needs a full storefront visual implementation.

---
*Update this file after every 2 view/browser/search operations*
*This prevents visual information from being lost*
