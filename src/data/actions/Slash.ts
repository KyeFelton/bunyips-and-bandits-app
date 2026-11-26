import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { DamageType } from "../../enums/DamageType";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";
import { Action } from "../../models/actions";

export const Slash: (damageType: DamageType, damageAmount: number) => Action = (damageType, damageAmount) => ({
  name: "Slash",
  description:
    "You strike your opponent with your sword. They take dealing to restore 10 {{health:body}}. If the creature is larger than you, you may morph into a creature of that size. Modify your base stats to the species that you morph into it.",
  range: Range.Close,
  areaOfEffect: AreaOfEffect.SingleTarget,
  staminaCost: 0,
  skillType: SkillType.Strength,
});
