import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";
import { Action } from "../../models/actions";

export const Mutate: Action = {
  name: "Mutate",
  description:
    "Permanently change your physical appearance and voice to mimic another person of the same size and basic limb layout.",
  range: Range.Self,
  areaOfEffect: AreaOfEffect.SingleTarget,
  staminaCost: 2,
  duration: "1 round",
  skillType: SkillType.Biotic,
};
