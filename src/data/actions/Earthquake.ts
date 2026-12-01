import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";
import { Action } from "../../models/actions";

export const Earthquake: Action = {
  name: "Earthquake",
  description:
    "Create a seismic wave that causes the ground to shake. Creatures in the area must pass a hard {{skill:agility}} check else be knocked down. Loose objects and structures may damage and collapse.",
  skillType: SkillType.Sonic,
  range: Range.Self,
  areaOfEffect: AreaOfEffect.Far,
  staminaCost: 4,
};
