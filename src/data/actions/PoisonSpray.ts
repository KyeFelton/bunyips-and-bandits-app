import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";
import { Action } from "../../models/actions";

export const NoxiousBreath: Action = {
  name: "Noxious breath",
  description:
    "Deal 3 {{damage:toxic}} damage.",
  skillType: SkillType.Biotic,
  range: Range.Close,
  areaOfEffect: AreaOfEffect.Close,
  staminaCost: 2,
};
