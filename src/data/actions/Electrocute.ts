import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";
import { Action } from "../../models/actions";

export const Electrocute: Action = {
  name: "Electrocute",
  description: "Deal 10 {{damage:electric}} damage. Your opponent is stunned.",
  skillType: SkillType.Electric,
  range: Range.Close,
  areaOfEffect: AreaOfEffect.SingleTarget,
  staminaCost: 5,
};
