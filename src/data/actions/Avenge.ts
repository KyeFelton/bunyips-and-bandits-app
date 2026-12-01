import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";
import { Action } from "../../models/actions";

export const Avenge: Action = {
  name: "Avenge",
  description:
    "Speak to the spirit of a deceased victim of an opponent you are engaged with. The victim may reveal information about your opponent based on your GM's discretion. If the opponent is innocent, then this action has no effect and costs no stamina.",
  skillType: SkillType.Spirit,
  range: Range.Self,
  areaOfEffect: AreaOfEffect.SingleTarget,
  staminaCost: 2,
  duration: "1 minute"
};
