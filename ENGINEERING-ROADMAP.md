# Engineering & Education 2.0

Status: planned; implementation and acceptance pending. Baseline CI run 49623370299 succeeded.

## Phase 1 — reproducibility and reliability
- Generate and commit a real npm lockfile; switch CI to npm ci; audit resolved dependencies without unrelated upgrades.
- Inspect interpreter and calculator tests; cover malformed input, units, non-finite values and bounds.
- Add browser smoke tests for navigation, search, calculators, 2D/3D fallback, mobile overflow and keyboard interaction.
- Verify deployed headers and commit; record evidence.

## Phase 2 — education
- Expand machining terminology, allowances, tolerances, fits, process planning and FANUC references. Cite authoritative controller-specific sources; distinguish turning and milling.
- Add worked examples and exercises with explanations, units and assumptions. Do not invent standard tables or controller behavior.

## Phase 3 — visualization
- Inspect Three.js lifecycle and lazy loading; measure before and after. Preserve 2D fallback, reduced motion and accessibility.
- Improve dimensions and sections only with explicit geometry and tests.

## Release gates
- Existing features preserved; tests and production build pass; browser checks recorded; no new paid service.
- Educational simulator only, not validation of real CNC programs.
- Keep main and production unchanged until review of feature branch. Russian hosting is deferred separately.
