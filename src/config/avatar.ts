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
  skin: "#bf9475",
  skinShadow: "#986d57",
  hair: "#28272e",
  hairDetail: "#4d494e",
  hoodie: "#587260",
  hoodieShadow: "#425d4e",
  hoodieLight: "#7b9279",
  trousers: "#404b47",
};

export const avatarPoses = ["back", "left", "front", "right"] as const;
export type AvatarPose = (typeof avatarPoses)[number];
