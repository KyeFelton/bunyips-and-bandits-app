import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";
import { Action } from "../../models/actions";

export const Catapult: Action = {
  name: "Catapult",
  description:
    "Suspend, move or throw a large sized or smaller creature or object to a near location. If done forcefully, they take 3 {{damage:force}} damage from the impact.",
  skillType: SkillType.Kinetic,
  range: Range.Near,
  areaOfEffect: AreaOfEffect.SingleTarget,
  staminaCost: 3,
};
