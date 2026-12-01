import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";
import { Action } from "../../models/actions";

export const MagneticTelekinesis: Action = {
  name: "Magnetic telekinesis",
  description:
    "Magically suspend, move and/or throw a small metal object in the air.",
  skillType: SkillType.Electric,
  range: Range.Near,
  areaOfEffect: AreaOfEffect.SingleTarget,
  staminaCost: 1,
};
