export type AvatarAppearance = {
  skin: string;
  skinShadow: string;
  hair: string;
  hairDetail: string;
  hoodie: string;
  hoodieShadow: string;
  hoodieLight: string;
  trousers: string;
};

export const avatarAppearance: AvatarAppearance = {
  skin: "#c89e80",
  skinShadow: "#ad8067",
  hair: "#303632",
  hairDetail: "#57544a",
  hoodie: "#587260",
  hoodieShadow: "#425d4e",
  hoodieLight: "#7b9279",
  trousers: "#404b47",
};

export const avatarPoses = ["back", "left", "front", "right"] as const;
export type AvatarPose = (typeof avatarPoses)[number];
