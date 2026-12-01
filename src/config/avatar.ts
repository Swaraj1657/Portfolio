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
  skin: "#c89469",
  skinShadow: "#9e6147",
  hair: "#282322",
  hairDetail: "#654d43",
  hoodie: "#514a47",
  hoodieShadow: "#34302f",
  hoodieLight: "#7c716b",
  trousers: "#363333",
};

export const avatarPoses = ["back", "left", "front", "right"] as const;
export type AvatarPose = (typeof avatarPoses)[number];
