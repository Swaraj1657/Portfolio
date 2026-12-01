type Fixture = readonly [originX: number, originY: number, width: number, height: number];

export const room = {
  width: 1440,
  height: 840,
  floorStart: 615,
  fixtures: {
    window: [79, 76, 295, 352],
    rack: [109, 478, 191, 260],
    plant: [320, 617, 93, 112],
    board: [477, 82, 551, 243],
    clock: [399, 124, 53, 53],
    desk: [433, 573, 620, 207],
    monitor: [566, 363, 345, 181],
    keyboard: [670, 555, 161, 16],
    mouse: [868, 548, 35, 17],
    lamp: [454, 411, 100, 162],
    notebook: [503, 546, 74, 25],
    folder: [524, 533, 67, 25],
    duck: [556, 513, 30, 32],
    mug: [938, 523, 52, 49],
    trophies: [1091, 102, 279, 187],
    satellite: [1110, 353, 243, 145],
    sideShelf: [1092, 542, 277, 17],
    telephone: [1257, 501, 92, 41],
    toolbox: [1111, 600, 184, 121],
    bookshelf: [1317, 600, 57, 119],
    backpack: [982, 694, 64, 77],
    avatar: [754, 606, 204, 406],
  } satisfies Record<string, Fixture>,
} as const;

export const roomBackdrop = { x: -room.width * 2, width: room.width * 5 };
export type FixtureName = keyof typeof room.fixtures;
