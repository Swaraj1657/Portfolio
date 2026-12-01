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

## Phase 4 — reference-led artwork and direct interaction

The seated portrait now has layered curls, a charcoal hoodie, accent-lit headphone cups, crossed legs, and a stitched gaming chair. The room opens briefly on the typing pose before showing the portrait on a first visit in the tab. Dragging the chair with a mouse or touch moves it along the front floor corridor. It can stay where released or settle at a nearby station. The dropdown was replaced with direct input, and the illustrated stations, Desk, and Skip movement continue to work with a keyboard.

The wall has four original workshop jokes and two visible blank notes. The notes migration preserves existing edits and updates untouched defaults. Below the room, the archive has a section index, three illustrated project spreads, experience, research, a grouped toolbox, achievements, education, and contact. A public team write-up supports the contribution details for Desert Terrain Segmentation. [LinkedIn team write-up](https://www.linkedin.com/posts/nishant-gosavi-6b626a28b_machinelearning-deeplearning-computervision-activity-7432485717483606016-aSa-)

Desktop Chrome verified free chair placement, snapping, retargeting, notebook history, blank note editing, and the archive index. Mobile Chrome verified touch dragging and opening the computer immediately after a drag. The 320 px layout had no page-width overflow.

### Files changed

- Illustration in `src/components/workshop/character/avatar-head.tsx`, `developer-avatar.tsx`, `lounge-pose.tsx`, `office-chair.tsx`, and `src/config/avatar.ts`
- Direct input in `src/components/workshop/character/chair-grip.tsx`, `src/components/workshop/scene/chair-motion.ts`, `tap-activation.ts`, `workshop-tools.tsx`, and `src/components/workshop/objects/board-ink.tsx`
- Sticky notes in `src/config/notes.ts`, `src/components/workshop/scene/workshop-context.tsx`, `src/components/workshop/objects/sticky-notes.tsx`, and `src/components/workshop/panels/workshop-dialog.tsx`
- Archive in `src/app/portfolio.css`, `src/app/page.tsx`, `src/components/portfolio/portfolio-art.tsx`, `portfolio.tsx`, and `src/config/profile.ts`
- Shared styling in `src/app/workshop-interactions.css` and `workshop-panels.css`

Suggested commit message `feat(workshop): redraw the room character and add direct chair dragging`

## Phase 5 — streaming computer chat and verification

The computer streams answers through Groq, uses recent turns to resolve follow-ups, and attaches matching public sources from the résumé, GitHub, Figshare, or LinkedIn. It supports New chat, stopping an active response, keyboard submission, and conversation history for the current tab. Local lookup covers missing setup, provider errors, and questions the public portfolio does not answer.

### Verification

| Check | Result |
| --- | --- |
| `npm run build`, `npm run typecheck`, and whitespace check | Passed |
| Live Groq request | Passed. A SkyLock question streamed 68 text chunks in one test and ended with the GitHub source link |
| Desktop Chrome at 1440 × 900 | Passed. Verified the Groq answer, a LinkedIn-backed question, a follow-up, reopening the chat, resetting it, and an off-topic fallback |
| Mobile Chrome at 390 × 844 and 320 × 740 | Passed. No page-width overflow or browser errors in the combined workshop and portfolio checks |
| Public assets | The configured key was absent from the checked browser assets. `.env.local` is git-ignored |

In one local desktop production run, Chromium reported 28,860 encoded document bytes and 303,574 encoded non-fetch asset bytes.

### Files changed

- Chat route and source lookup in `src/app/api/portfolio-answer/route.ts`, `src/lib/portfolio-answers.ts`, and `src/lib/read-lines.ts`
- Chat client and styles in `src/components/workshop/panels/portfolio-chat.tsx`, `workshop-dialog.tsx`, and `src/app/workshop-panels.css`
- Configuration and review notes in `.env.example`, `README.md`, `docs/DESIGN_SPEC.md`, `docs/IMPLEMENTATION_PLAN.md`, and `docs/PROGRESS.md`

Suggested commit message `feat(workshop): stream sourced portfolio answers with Groq`

## Workshop artwork and credential previews

The desktop room spans the available width with a small frame gutter. The seated character has a three-quarter lounge pose, separate front, rear and profile artwork, and planted feet before rolling. The **Hi!** control opens a short introduction with a wave. The developer loop chalkboard has a pointing gesture and accepts sketches and typed notes. The monitor’s sticky note opens the portfolio chat.

Experience links to the Velorithm completion and recommendation letters. Achievements links to the supplied NVIDIA and Oracle Academy certificates. The viewers use full-size document images. The Velorithm previews omit the OpenSign envelope identifiers. The chatbot uses the same document titles and links in answers about experience and credentials.

| Check | Result |
| --- | --- |
| Production build, type check, and whitespace check | Passed. Six project pages and five credential viewers were prerendered |
| Desktop Chrome at 1530 × 724 | Verified the wide room, character angles, mouse drag, wave, headset, pointing, coffee, window states, lamp, animated clock, sketch tools, and sticky-note persistence |
| Mobile Chrome at 390 × 844 and 320 × 740 | Verified touch dragging, reduced-motion greeting, section navigation, and document layouts with no page-width overflow |
| Portfolio archive | Checked category filters, all case-study routes, the repository-linked demo configuration, and all five credential images |
| Groq and source links | Verified streamed answers, project and document links, and the off-topic fallback. Checked 21 browser assets for the configured server key |

## Full-room framing, sorting board, and chat formatting

The desktop room fits the viewport height. The illustrated wall and floor extend across the frame and follow the window tint. The seated character rests both feet on the floor and tracks the numbers on the board during sorting.

The board demonstrates bubble sort with a shuffled set of eight numbers. Visitors can run, pause, step, replay, and shuffle. Comparisons, swaps, and settled values have separate visual treatments. Draw and Clear work alongside the visualizer.

The chat displays paragraphs, lists, headings, and tables with source links. Direct questions about Go, name, and college use the profile facts without waiting for Groq. The model prompt asks for a short answer and specific attribution to the evidence.

| Check | Result |
| --- | --- |
| Desktop Chrome at 1530 × 738, 1440 × 900, 1920 × 650, and 1024 × 600 | Scene and toolbar fit. Checked the night backdrop and both shoes at rest |
| Sorting | Verified comparison highlights, swapping, avatar pointing, pause and resume, sorted output, shuffle, and drawing alongside playback |
| Chat | Verified the exact Go question, a follow-up, a live sourced Groq answer, and a saved table with headings and bullets |
| Mobile Chrome at 390 × 844 | Verified tap controls, reduced motion, the answer table, and horizontal containment |

## Furnished side walls and container deployment

Wide screens have a pegboard and tool bench on the left, plus a lit reading nook on the right. The scene measures the side walls and fits the illustrations into the available space. Narrower desktop scenes use wall trim where it fits. Mobile visitors pan the central room.

The root Dockerfile builds a standalone Next.js image on Node.js 22. The runtime serves the browser assets and public media as a non-root user. The build context excludes local environment files and original PDFs. The Vercel configuration selects the Container preset. The README records the port and runtime variables to set on the project.

| Check | Result |
| --- | --- |
| Production build, type check, and whitespace check | Passed |
| Browser review | Checked the furnished sides at 1530 × 738 and 1920 × 650, night lighting, desktop resizing, and mobile panning at 390 × 844 |
| Docker build | Built `the-workshop:local` on Linux amd64 |
| Container smoke test | Confirmed the runtime user, home, project and credential routes, public media, optimized image, CSS, and a live Groq response streamed from the container |

Vercel project settings and deployment remain to be completed in Vercel.

## Simpler workshop layout

The added side furnishings were removed. On wider screens, the window and project rack move left and the trophy shelf, research display, phone, and toolbox move right. The chair’s stops and drag bounds follow the available space.

The production build and the rebuilt `the-workshop:local` image passed. Chrome verified the desktop spacing at 1530 × 738, sunset, drag snapping to the project rack, chair placement after resizing, the research link, the telephone dialog, bubble sort, the computer, and mobile navigation at 390 × 844.
