export const stickyNotes = [
  { x: 926, y: 368, angle: 6, color: "#e7d39a", lines: ["It works on", "my machine"] },
  { x: 968, y: 433, angle: -7, color: "#cad0af", lines: ["Trust i am", "engineer"] },
  { x: 430, y: 365, angle: -5, color: "#dcc5a4", lines: ["I'll fix it", "tomorrow. - 2024"] },
  { x: 378, y: 441, angle: -4, color: "#ded7a9", lines: ["Never deploy", "on friday"] },
  { x: 378, y: 208, angle: 3, color: "#c9d1b3", lines: [] },
  { x: 380, y: 281, angle: -5, color: "#e7d6a2", lines: [] },
] as const;

export const priorStickyDefaults = [
  "TODO: Remove\nthis TODO.", "It works on\nmy machine.", "Never deploy\non Friday.",
  "First make it work,\nthen make it better.", "", "",
];

export const previousStickyDefaults = [
  "The bug has\na bigger roadmap\nthan we do.", "Chaos is a feature.\nLog it anyway.",
  "Your compiler\nhas receipts.", "Rollback is a\nlove language.", "", "",
];
