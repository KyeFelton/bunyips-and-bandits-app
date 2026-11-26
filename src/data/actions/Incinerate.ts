import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";
import { Action } from "../../models/actions";

export const Incinerate: Action = {
  name: "Incinerate",
  description:
    "Deal 8 {{damage:fire}} damage. Your opponent catches fire. Metal melts under the intense heat.",
  skillType: SkillType.Pyro,
  range: Range.Close,
  areaOfEffect: AreaOfEffect.SingleTarget,
  staminaCost: 4,
};
