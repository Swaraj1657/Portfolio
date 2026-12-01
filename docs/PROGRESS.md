# Workshop progress

## Phase 1 — illustrated room

Complete and awaiting review. The room uses a shared 1440 × 840 canvas and original SVG components, with 22 named fixtures. It retains the reference’s front-facing arrangement and adds the requested secondary desk and workshop objects. The seated silhouette establishes the placement of the future animated avatar. On narrow screens, the room opens at the desk and pans in both directions.

### Verification

| Check | Result |
| --- | --- |
| `npm run typecheck` | Passed |
| `npm run build` | Passed. Next.js prerendered `/` |
| Playwright with Chrome at 1440 × 900 | HTTP 200. Full composition visible, no page-width overflow, keyboard focus reaches GitHub and the scene, and no browser errors |
| Playwright with Chrome at 390 × 844 | HTTP 200. Scene starts centered, a touch swipe scrolls the room, both ends are reachable, and there is no page-width overflow or browser error |

In one unthrottled local production run, Chromium recorded 22,038 encoded HTML bytes and 254,891 encoded resource bytes at each viewport size. The navigation load event ended at 268 ms in the desktop run and 137 ms in the mobile run. These are local measurements.

### Files changed

- Repository setup and run instructions in `.gitignore`, `AGENTS.md`, `README.md`, `package.json`, `package-lock.json`, `postcss.config.mjs`, and `tsconfig.json`
- App shell in `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`, and `public/workshop-mark.svg`
- Typed data in `src/config/profile.ts` and `src/config/scene.ts`
- Scene layers in `src/components/workshop/scene/fixture.tsx`, `room-background.tsx`, `scene-viewport.tsx`, and `workshop-scene.tsx`
- Fixture artwork in `src/components/workshop/objects/architecture-board.tsx`, `right-wall.tsx`, `window-wall.tsx`, and `workstation.tsx`
- Seated figure and chair artwork in `src/components/workshop/character/seated-silhouette.tsx`
- Review docs in `docs/DESIGN_SPEC.md`, `docs/IMPLEMENTATION_PLAN.md`, and `docs/PROGRESS.md`

### Pending review

Phase 2 covers the configurable avatar, additional poses, and reusable chair and headset layers. Character movement, object interactions, content panels, terminal, guided tour, Quick View, and the final accessibility and performance pass are scheduled for later phases. The Phase 1 clock and accessories are static.

Suggested commit message `feat(workshop): build the phase 1 illustrated room`
