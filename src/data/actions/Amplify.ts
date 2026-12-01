import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";
import { Action } from "../../models/actions";

export const Amplify: Action = {
  name: "Amplify",
  description:
    "Amplify a nearby sound to draw attention or intimidate creatures with {{sense:hearing}} sense.",
  skillType: SkillType.Sonic,
  range: Range.Near,
  areaOfEffect: AreaOfEffect.SingleTarget,
  staminaCost: 0,
};
