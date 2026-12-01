import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";
import { Action } from "../../models/actions";

export const Rifle: Action = {
  name: "Rifle",
  description:
    "Rapidly propel a small object to deal 2 {{damage:force}} and 2 {{damage:slash}} damage.",
  skillType: SkillType.Electric,
  range: Range.Near,
  areaOfEffect: AreaOfEffect.SingleTarget,
  staminaCost: 2,
};
