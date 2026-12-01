import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";
import { Action } from "../../models/actions";

export const Lightning: Action = {
  name: "Lightning",
  description: "Deal 8 {{damage:electric}} damage. Your opponent is stunned.",
  skillType: SkillType.Electric,
  range: Range.Near,
  areaOfEffect: AreaOfEffect.SingleTarget,
  staminaCost: 6,
};
