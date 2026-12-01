import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";
import { Action } from "../../models/actions";

export const Pulverise: Action = {
  name: "Pulverise",
  description:
    "Deal 8 {{damage:force}} damage through sonic waves.",
  skillType: SkillType.Sonic,
  range: Range.Close,
  areaOfEffect: AreaOfEffect.SingleTarget,
  staminaCost: 3,
};
