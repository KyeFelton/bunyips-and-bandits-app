import { Item } from "../../models/items";
import { ItemType } from "../../enums/ItemType";
import { DamageType } from "../../enums/DamageType";
import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";

export const SteelJavelin: Item = {
  name: "Steel javelin",
  weapon: {
    damage: {
      type: DamageType.Slash,
      amount: 2,
    }
  },
  equippedEffects: [
    {
      custom:
        "When thrown, roll with advantage.",
    }
  ],
  actions: [
    {
      name: "Pierce",
      description:
        "Deal 2 {{damage:slash}} damage.",
      range: Range.Close,
      areaOfEffect: AreaOfEffect.SingleTarget,
      staminaCost: 0,
      skillType: SkillType.Strength,
    }
  ],
  singleUse: false,
  slots: 1,
  defaultCost: 400,
  itemType: ItemType.Weapon,
};
