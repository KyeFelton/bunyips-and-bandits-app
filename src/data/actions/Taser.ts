import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";
import { Action } from "../../models/actions";

export const Taser: Action = {
  name: "Taser",
  description:
    "Deal 1 {{damage:electric}} damage. Your opponent is stunned.",
  skillType: SkillType.Electric,
  range: Range.Close,
  areaOfEffect: AreaOfEffect.SingleTarget,
  staminaCost: 1,
};
