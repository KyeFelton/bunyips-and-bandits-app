import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";
import { Action } from "../../models/actions";

export const Freeze: Action = {
  name: "Freeze",
  description:
    "Touch a body of water to absorb its heat and freeze it. If the body of water is large, only the surface freezes.",
  skillType: SkillType.Pyro,
  range: Range.Close,
  areaOfEffect: AreaOfEffect.SingleTarget,
  staminaCost: 1,
};
