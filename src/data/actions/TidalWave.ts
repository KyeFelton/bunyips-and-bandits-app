import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";
import { Action } from "../../models/actions";

export const TidalWave: Action = {
  name: "Tidal Wave",
  description:
    "Summon a powerful tidal wave from an existing body of water. Deal 3 {{damage:force}} damage from the impact.",
  skillType: SkillType.Kinetic,
  range: Range.Near,
  areaOfEffect: AreaOfEffect.Near,
  staminaCost: 3,
};
