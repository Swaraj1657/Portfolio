# Workshop progress

## Phase 1 — illustrated room

Complete. The room uses a shared 1440 × 840 canvas and original SVG components, with 22 named fixtures. It retains the reference’s front-facing arrangement and adds the requested secondary desk and workshop objects. The seated silhouette established the placement of the animated avatar. On narrow screens, the room opens at the desk and pans in both directions.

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

### Phase 1 handoff

Phase 1 delivered the initial static clock, accessories, and seated figure. Phase 2 adds the room interactions requested during review.

Suggested commit message `feat(workshop): build the phase 1 illustrated room`

## Phase 2 — avatar, room interactions, and portfolio

The workshop opens above a separate, server-rendered portfolio. Projects features SkyLock, followed by Experience, Research, Skills, Education, and Contact. The monitor, rack, notebook, satellite display, toolbox, and telephone link to their matching sections.

The avatar uses independent head, hair, face, limb, headset, microphone, and chair layers with a configurable palette. The chair previews four seated poses with an in-place swivel. The window latch and sky are independent controls. The lamp toggles, the plant blooms, the mug steams, and the clock follows local time. Whiteboard marks and typed notes are local to the current page session.

### Verification

| Check | Result |
| --- | --- |
| `npm run build` and `npm run typecheck` | Passed. Next.js prerendered `/` |
| Playwright with Chrome at 1440 × 900 | Passed. Verified five sky modes, window latch, lamp, plant, animated steam, clock ticking, freehand drawing, typed notes, erasing, four seated poses, headset cycling, section links, and reduced motion |
| Playwright with Chrome at 390 × 844 | Passed. Verified centered opening, touch panning, multi-point touch drawing, Done and Clear controls, and portfolio navigation |
| Playwright with Chrome at 320 × 740 | Passed. No page-width overflow |

The production browser checks reported no page or console errors. External links use the supplied URLs, and the checks verify their destinations in the page markup.

### Files changed

- App shell and styles in `src/app/page.tsx`, `globals.css`, `portfolio.css`, and `workshop-interactions.css`
- Portfolio content in `src/components/portfolio/portfolio.tsx` and `src/config/profile.ts`
- Avatar configuration and SVG layers in `src/config/avatar.ts` and `src/components/workshop/character/`, replacing `seated-silhouette.tsx`
- Room controls in `src/components/workshop/objects/architecture-board.tsx`, `board-ink.tsx`, `desk-lamp.tsx`, `wall-clock.tsx`, `window-wall.tsx`, and `workstation.tsx`
- Scene integration in `src/components/workshop/scene/scene-control.tsx`, `scene-viewport.tsx`, `station-link.tsx`, and `workshop-scene.tsx`
- Review and run documentation in `README.md`, `docs/DESIGN_SPEC.md`, `docs/IMPLEMENTATION_PLAN.md`, and `docs/PROGRESS.md`

### Pending review

Phase 3 covers typing, coordinated chair travel, and floor routes. The scripted greeting, dialogue, station drawers, resume viewer, achievements content, terminal, and guided tour remain scheduled for later phases.

Suggested commit message `feat(workshop): add interactive room and scroll-down portfolio`
