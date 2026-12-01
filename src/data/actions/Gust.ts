import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";
import { Action } from "../../models/actions";

export const Gust: Action = {
  name: "Gust",
  description:
    "Manifest a large gust of wind. Creatures lose {{sense:smell}} for one round and must pass a moderate {{skill:strength}} check otherwise be pushed back a close distance.",
  skillType: SkillType.Kinetic,
  range: Range.Self,
  areaOfEffect: AreaOfEffect.Near,
  staminaCost: 1,
};
