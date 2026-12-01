import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";
import { Action } from "../../models/actions";

export const SpiritLink: Action = {
  name: "Spirit link",
  description:
    "Commune with a spirit by touching a sentimental object they once possessed or a place they once called home.",
  skillType: SkillType.Spirit,
  range: Range.Self,
  areaOfEffect: AreaOfEffect.SingleTarget,
  staminaCost: 2,
  duration: "1 minute",
};
