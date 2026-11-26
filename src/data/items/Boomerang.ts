import { Item } from "../../models/items";
import { ItemType } from "../../enums/ItemType";
import { DamageType } from "../../enums/DamageType";
import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";

export const Boomerang: Item = {
  name: "Boomerang",
  weapon: {
    damage: {
      type: DamageType.Force,
      amount: 2,
    }
  },
  equippedEffects: [
    {
      custom:
        "If thrown at a target and misses, returns back to your hand.",
    },
  ],
  actions: [
    {
      name: "Clobber",
      description:
        "Deal 2 {{damage:force}} damage.",
      range: Range.Close,
      areaOfEffect: AreaOfEffect.SingleTarget,
      staminaCost: 0,
      skillType: SkillType.Strength,
    }
  ],
  singleUse: false,
  slots: 1,
  defaultCost: 50,
  itemType: ItemType.Weapon,
};
