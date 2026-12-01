export const stickyNotes = [
  { x: 926, y: 368, angle: 6, color: "#e7d39a", lines: ["The bug has", "a bigger roadmap", "than we do."] },
  { x: 968, y: 433, angle: -7, color: "#cad0af", lines: ["Chaos is a feature.", "Log it anyway."] },
  { x: 430, y: 365, angle: -5, color: "#dcc5a4", lines: ["Your compiler", "has receipts."] },
  { x: 378, y: 441, angle: -4, color: "#ded7a9", lines: ["Rollback is a", "love language."] },
  { x: 378, y: 208, angle: 3, color: "#c9d1b3", lines: [] },
  { x: 380, y: 281, angle: -5, color: "#e7d6a2", lines: [] },
] as const;

export const priorStickyDefaults = [
  "TODO: Remove\nthis TODO.", "It works on\nmy machine.", "Never deploy\non Friday.",
  "First make it work,\nthen make it better.", "", "",
];
