import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";
import { Action } from "../../models/actions";

export const Pandemonium: Action = {
  name: "Pandemonium",
  description:
    "Near creatures hallucinate for one round. Describe the illusions that they perceive to the GM.",
  skillType: SkillType.Psychic,
  range: Range.Self,
  areaOfEffect: AreaOfEffect.Near,
  staminaCost: 5,
};
