import { Item } from "../../models/items";
import { ItemType } from "../../enums/ItemType";
import { DamageType } from "../../enums/DamageType";
import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";

export const LightningstoneClub: Item = {
  name: "Lightningstone club",
  weapon: {
    damage: {
      type: DamageType.Force,
      amount: 2,
    }
  },
  equippedEffects: [
    {
      custom: "Your target is stunned.",
    },
  ],
  actions: [
    {
      name: "Clobber",
      description:
        "Deal 2 {{damage:force}} damage. Your opponent is stunned.",
      range: Range.Close,
      areaOfEffect: AreaOfEffect.SingleTarget,
      staminaCost: 0,
      skillType: SkillType.Strength,
    }
  ],
  singleUse: false,
  slots: 2,
  defaultCost: 2000,
  itemType: ItemType.Weapon,
};
