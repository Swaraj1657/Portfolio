import type { CSSProperties } from "react";
import { avatarAppearance } from "../../config/avatar";
import { AvatarHead } from "../workshop/character/avatar-head";
import { ChairArmrests, ChairBackrest, ChairBase, ChairSeat } from "../workshop/character/office-chair";
import { LoungingHoodie, LoungingLegs } from "../workshop/character/lounge-pose";

const colors = {
  "--avatar-skin": avatarAppearance.skin,
  "--avatar-skin-shadow": avatarAppearance.skinShadow,
  "--avatar-hair": avatarAppearance.hair,
  "--avatar-hair-detail": avatarAppearance.hairDetail,
  "--avatar-hoodie": avatarAppearance.hoodie,
  "--avatar-hoodie-shadow": avatarAppearance.hoodieShadow,
  "--avatar-hoodie-light": avatarAppearance.hoodieLight,
  "--avatar-trousers": avatarAppearance.trousers,
} as CSSProperties;

export function ContactCharacter() {
  return (
    <svg className="contact-character" viewBox="-130 -218 260 440" role="img" aria-label="Swaraj in his workshop chair">
      <g style={colors}>
        <ChairBase />
        <ChairBackrest pose="lounge" />
        <ChairSeat />
        <LoungingLegs relaxed />
        <LoungingHoodie gesture={null} />
        <AvatarHead pose="lounge" light="#a2ba8b" />
        <ChairArmrests back={false} />
      </g>
    </svg>
  );
}
