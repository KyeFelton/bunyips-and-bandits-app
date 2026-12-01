import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";
import { Action } from "../../models/actions";

export const SpiritProjection: Action = {
  name: "Spirit projection",
  description:
    "Project your soul into an incorporeal form, leaving your physical form in an unconscious state. While projected, you move through solid objects and can fly. Your incorporeal form can suffer mental damage while your physical body can still take physical damage.",
  skillType: SkillType.Spirit,
  range: Range.Self,
  areaOfEffect: AreaOfEffect.SingleTarget,
  staminaCost: 2,
  duration: "1 minute"
};
