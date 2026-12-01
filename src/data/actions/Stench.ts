import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";
import { Action } from "../../models/actions";

export const Stench: Action = {
  name: "Stench",
  description:
    "A horrendous stench radiates from your body. Nearby creatures are stunned and lose {{sense:smell}} for one round.",
  skillType: SkillType.Biotic,
  range: Range.Self,
  areaOfEffect: AreaOfEffect.Near,
  staminaCost: 2,
};
