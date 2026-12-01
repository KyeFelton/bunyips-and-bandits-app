import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";
import { Action } from "../../models/actions";

export const Tornado: Action = {
  name: "Tornado",
  description:
    "Conjure a devastating tornado. All creatures take 1 {{damage:force}} damage for each creature or object in the area of effect, lose {{sense:smell}}, and must pass an extreme {{skill:strength}} check otherwise they are held in place for one round. Any creature that attempts to move through or throw an object in the area of effect must pass an extreme {{skill:strength}} check to succeed.",
  skillType: SkillType.Kinetic,
  range: Range.Near,
  areaOfEffect: AreaOfEffect.Near,
  staminaCost: 4,
  duration: "1 round",
};
