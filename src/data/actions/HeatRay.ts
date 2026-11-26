import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";
import { Action } from "../../models/actions";

export const HeatRay: Action = {
  name: "Heat ray",
  description:
    "Deal 2 {{damage:fire}} damage. Your opponent catches fire.",
  skillType: SkillType.Radiant,
  range: Range.Far,
  areaOfEffect: AreaOfEffect.SingleTarget,
  staminaCost: 2,
};
