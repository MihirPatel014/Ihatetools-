# E-Commerce Business Calculator Toolkit

Shared calculation engine and module registry for the Indian marketplace seller calculators under `/tools/*`.

## Setup

```bash
bun install
bun run test   # engine unit tests
bun run dev    # Next.js app
```

## Architecture

| Path | Role |
|------|------|
| `types.ts` | Shared input/result interfaces |
| `money.ts` | INR formatting, clamps, rounding |
| `catalog.ts` | Sample defaults and product helpers |
| `engine.ts` | Pure calculation modules (no React) |
| `modules.ts` | Hub registry (name, href, category, phase) |
| `storage.ts` | Browser scenario save/load + CSV export |
| `engine.test.ts` | Node test runner via `tsx` |

UI lives in `src/components/tools/*` and `src/components/ecommerce/*`, with App Router pages under `src/app/tools/<slug>/page.tsx`. Hub: `/tools/ecommerce-calculators`.

## Modules shipped

1. **Sales Target & Bundle Profit** — `/tools/ecommerce-profit-planner`
2. **Product Pricing** — `/tools/product-pricing-calculator`
3. **Reverse Investment** — `/tools/reverse-investment-calculator`
4. **Capital Rotation** — `/tools/capital-rotation-calculator`
5. **Working Capital & Settlement** — `/tools/working-capital-calculator`
6. **Return & Damage Impact** — `/tools/return-impact-calculator`
7. **Price & Profit (GST)** — existing `/tools/price-profit-calculator`

Engine also includes helpers for marketplace comparison, GST estimates, break-even, advertising, inventory restock, and P&L for later UI modules.

## Calculation assumptions

- **Returns**: customer return rate applies to dispatched orders; retained sales = dispatches × (1 − return rate).
- **Inventory**: purchase for *all* dispatches, not only retained sales.
- **Damage**: applied to returned units only (`damageAmongReturnsPct`).
- **Profit margin** ≠ **markup**. Margin = profit ÷ net revenue; markup = (sell − cost) ÷ cost.
- **Capital rotation**: profit uses the supplied net margin; settlements are delayed before full reinvestment.
- Defaults are planning samples (not live marketplace fee schedules). GST helpers are estimates, not tax advice.

## Adding a module

1. Add input/result types in `types.ts`.
2. Implement a pure function in `engine.ts` and cover it in `engine.test.ts`.
3. Register metadata in `modules.ts` (`href` under `/tools/...`).
4. Create a themed client component (reuse `CalculatorShell`) + `page.tsx` with metadata/JSON-LD.
5. Register the tool in `src/data/tools.ts` and map its `iconName` in `ToolsExplorer.tsx`.
6. Bump the `ecommerce-tools` category `count`.
