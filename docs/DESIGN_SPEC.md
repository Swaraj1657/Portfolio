# Workshop design specification

The workshop is a front-facing SVG illustration on a 1440 × 840 canvas. The supplied reference determines the major silhouettes and their placement. The mountain window and projects rack sit to the left, the chalkboard and occupied desk anchor the middle, and the trophy shelf, research display, and toolbox sit to the right.

When the desktop frame has room on either side, the window and project rack shift left and the achievement shelf, research display, phone, and toolbox shift right. The chair’s stopping points follow those fixtures. Narrow screens can pan the room.

Use a warm ivory wall, weathered wood floor, charcoal equipment, sage fabric, muted blue instruments, and restrained brass accents. Flat fills, a few depth planes, and contact shadows define the furniture. Small panel engravings, seams, and wood grain supply detail without competing with the familiar silhouettes.

The page header carries the workshop name, tagline, and shortcuts to the portfolio and GitHub. The workshop is the opening view. Beneath it, a server-rendered portfolio presents SkyLock, experience, research, skills, education, and contact. Several workshop fixtures link directly to the corresponding sections. On narrow screens, the scene opens at the desk and keeps its proportions in a keyboard-focusable horizontal scroll region.

Room components share a typed map of local origins and nominal dimensions. Paint order runs from the room shell through wall fixtures and furniture to the foreground figure. The seated developer has separate back, front, and three-quarter geometry, plus a configurable palette. The opposite three-quarter turns share profile geometry. The chair, headset, and avatar remain grouped at the same floor anchor during an in-place swivel.

The desk and the other stations use fixed floor anchors. Chair trips follow the clear corridor in front of the desk legs, with both wheels and character in the same moving SVG group. Dragging uses the same front corridor and snaps to a station only when released nearby. Selecting a new station while rolling starts from the current position. On narrow screens the viewport pans toward the destination. A reduced-motion preference or Skip movement selects the destination immediately.

The glass cycles through five outdoor scenes while the window latch controls the sash independently. Sky changes tint the room and adjust the lamp and monitor glow. The lamp switches locally, the plant blooms on activation, the coffee emits steam, and the clock follows the visitor’s local time. The chalkboard animates bubble sort and shows each comparison, swap, and sorted value. It also accepts sketches and typed notes. Clear removes visitor marks and the typed note. Motion respects the visitor’s reduced-motion preference.

The computer presents a streaming Groq conversation grounded in the same curated public facts used below the scene. A browser-local notebook and editable sticky notes use the room’s ivory, sage, and wood colors. Two wall notes start blank. The scroll-down archive uses the same palette, with a section index, illustrated project spreads, an experience entry, a research spread, a grouped toolbox, awards, education, and contact.
