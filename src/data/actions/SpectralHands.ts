import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";
import { Action } from "../../models/actions";

export const SpectralHands: Action = {
  name: "Spectral hands",
  description:
    "Shadowy hands emerge from the ground and grapple your target. They are held in place and cannot move or dodge for one round.",
  skillType: SkillType.Spirit,
  range: Range.Near,
  areaOfEffect: AreaOfEffect.SingleTarget,
  staminaCost: 1,
  duration: "1 round"
};
