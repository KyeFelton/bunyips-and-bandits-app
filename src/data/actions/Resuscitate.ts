import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";
import { Action } from "../../models/actions";

export const Resuscitate: Action = {
  name: "Resuscitate",
  description:
    "Bring back to life an ally that has died in the last minute. They regain 1 {{health:body}}.",
  skillType: SkillType.Biotic,
  range: Range.Close,
  areaOfEffect: AreaOfEffect.SingleTarget,
  staminaCost: 4,
  duration: "1 round",
};
