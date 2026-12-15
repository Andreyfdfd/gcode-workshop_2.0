# Web Engineering Standard v1.0

Apply to all changes. User goal: professional Russian CNC education, not generic AI templates. Preserve accepted functionality and minimize paid services.

## Workflow
- Inspect current code, architecture, tests and relevant official version-specific documentation before editing.
- Define scope, acceptance criteria, edge cases and non-goals. Keep changes cohesive and reversible; prefer feature branches and preview deployments for risky changes.
- Never invent APIs, references, test results or deployment status. Do not mark complete without evidence. Report blockers and remaining risks.
- Run tests, typecheck/build, dependency audit and browser end-to-end checks where available. Check mobile, keyboard, light/dark, loading/empty/error states. Verify deployed commit and HTTP headers. Do not weaken tests to make them pass.
- Keep a concise progress record and meaningful commits. Do not merge unrelated major dependency upgrades automatically.

## Design
- Use project-specific design tokens, consistent typography, spacing, icons and interaction states. Layout follows user tasks, not generic landing-page patterns. Avoid decorative card nesting, gratuitous gradients/glows, meaningless animation and marketing filler.
- Aim for WCAG 2.2 AA; semantic controls, visible focus, contrast, keyboard access, reduced motion and accessible alternatives to canvas.
- Responsive layouts with no unintended overflow; test touch controls and realistic content.

## Engineering
- Strict TypeScript; simple modular architecture; reuse existing code; avoid unnecessary dependencies and premature abstraction.
- Validate untrusted input and bound computation. Never expose secrets in frontend. Apply relevant OWASP ASVS controls; server-side authorization if backend is introduced. Maintain CSP and security headers; verify live responses.
- Commit a real package-lock.json and use npm ci once available. Audit dependencies and review updates. Least privilege for CI. Do not claim zero vulnerabilities means secure.
- Lazy-load heavy Three.js modules; dispose GPU resources/listeners; render on demand; handle unavailable/lost WebGL. Measure performance rather than guessing.
- Target Core Web Vitals LCP <=2.5s, INP <=200ms, CLS <=0.1 at p75 when field data exists; use lab tests as proxies, not proof.
- Use semantic metadata and crawlable public content where appropriate; no unnecessary tracking.

## CNC education
- Verify technical claims against authoritative sources and identify controller/version and machine type. Distinguish educational simulation from real machine validation. Never imply a toolpath is safe to run on a real machine.
- Use clear Russian explanations, worked examples, diagrams, exercises and feedback. Preserve local progress; do not treat it as certified assessment.
- Current commands: npm test, npm run build, npm audit --audit-level=moderate.
- Open issues: lockfile absent; live headers not verified; browser E2E and accessibility checks pending; lazy-load 3D.

## References
- https://owasp.org/projects/ASVS
- https://www.w3.org/TR/wcag/
- https://playwright.dev/docs/accessibility-testing
- https://www.anthropic.com/research/effective-harnesses-for-long-running-agents
- https://www.anthropic.com/research/harness-design-long-running-apps
- https://view.ceros.com/veracode/genai-code-security-report2025
- https://agents.md/
- https://www.designlounge.live/ai-slop (limited observational sample; visual patterns do not prove AI authorship)
