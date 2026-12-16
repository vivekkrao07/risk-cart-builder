# CART Risk Explorer

A React and TypeScript project for exploring risk classification with decision trees. The implementation is in [src/lib/cart.ts](src/lib/cart.ts).

## Run locally

Use Node.js and npm. From the repository root run `npm ci` followed by `npm run dev`. Open the local URL printed by Vite.

## Interpreting a tree

CART recursively splits examples using feature thresholds. Follow the branches from the root to a leaf to understand a decision.

## Validation checklist

Keep a separate test split, fit preprocessing on training rows only, and compare predictions with a majority-class baseline. Report the split, class counts, confusion matrix and recall alongside accuracy. Treat displayed scores as exploratory until reproduced.
