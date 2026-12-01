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

## Phase 3 — chair travel, portrait, notes, and computer

The seated avatar and chair now roll together between eight floor anchors. The controller plays a turn, foot push, roll, and arrival, with cancellation from the current position. Pressing Skip movement or enabling reduced motion completes the active trip immediately. Mobile follows the selected station with a horizontal pan. The desk pose resumes typing on return.

The supplied photo guided changes to the avatar’s illustrated hair, brows, jaw, and facial detail. The separate portfolio uses the room’s wood, paper, and sage colors. The project list, internship, research, and achievements use supported details from the supplied résumé and public repositories. [SkyLock](https://github.com/Swaraj1657/SkyLock) · [HerSafeZone](https://github.com/Swaraj1657/HerSafeZone) · [Desert Terrain Segmentation](https://github.com/pushpendar881/DesertSeg) · [SAR dataset repository](https://github.com/Swaraj1657/sar-optical-semantic-masks)

Visitors can save a notebook entry, edit the four original sticky notes, or pin two more. These changes stay in the browser. The computer answers free-form portfolio questions, links to the supporting sections or repositories, and uses local lookup by default. The optional OpenAI connection uses the curated public facts as context.

### Verification

| Check | Result |
| --- | --- |
| `npm run build`, `npm run typecheck`, and whitespace check | Passed. Next.js prerendered `/` and registered the Q&A route |
| Playwright with Chrome at 1440 × 900 | Passed. Checked sampled motion coordinates, chair and avatar grouping, mid-trip retargeting, skipping, live reduced-motion changes, questions and follow-ups, notes and new sticky pins after reload, and portfolio navigation |
| Playwright with Chrome at 390 × 844 and 320 × 740 | Passed. Verified station panning, touch computer controls, a lookup answer, lamp and whiteboard, and no page-width overflow |
| Configured model route with a mocked Responses API | Passed. Verified the request contained relevant public facts and the response preserved the source link |

No live model credentials were configured for this build. Desktop and mobile browser checks reported no errors.

### Files changed

- Setup and instructions in `.env.example`, `.gitignore`, `package.json`, `package-lock.json`, `README.md`, `docs/DESIGN_SPEC.md`, `docs/IMPLEMENTATION_PLAN.md`, and `docs/PROGRESS.md`
- App shell, styles, and Q&A endpoint in `src/app/page.tsx`, `globals.css`, `portfolio.css`, `workshop-interactions.css`, `workshop-panels.css`, and `api/portfolio-answer/route.ts`
- Portfolio and public facts in `src/components/portfolio/portfolio.tsx`, `src/config/profile.ts`, and `src/lib/portfolio-answers.ts`
- Avatar appearance and movement in `src/config/avatar.ts`, `src/config/stations.ts`, `src/components/workshop/character/avatar-head.tsx`, and `developer-avatar.tsx`
- Workshop controls in `src/components/workshop/scene/chair-motion.ts`, `scene-viewport.tsx`, `station-link.tsx`, `workshop-context.tsx`, `workshop-scene.tsx`, and `workshop-tools.tsx`
- Editable notes and computer panels in `src/config/notes.ts`, `src/components/workshop/objects/architecture-board.tsx`, `sticky-notes.tsx`, `workstation.tsx`, `src/components/workshop/panels/portfolio-chat.tsx`, and `workshop-dialog.tsx`

### Pending review

The scripted greeting, station gestures and dialogue, resume viewer, simulated terminal, and guided tour remain in later phases.

Suggested commit message `feat(workshop): add chair travel and portfolio computer`
