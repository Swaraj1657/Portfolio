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
  skin: "#c88d67",
  skinShadow: "#8f543e",
  hair: "#252020",
  hairDetail: "#624b40",
  hoodie: "#514945",
  hoodieShadow: "#333130",
  hoodieLight: "#72655e",
  trousers: "#373433",
};

export const avatarPoses = ["back", "left", "front", "right", "lounge"] as const;
export type AvatarPose = (typeof avatarPoses)[number];
export type AvatarGesture = "wave" | "point" | "headset" | "thinking";
