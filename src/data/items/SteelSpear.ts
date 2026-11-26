import { Item } from "../../models/items";
import { ItemType } from "../../enums/ItemType";
import { DamageType } from "../../enums/DamageType";
import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";

export const SteelSpear: Item = {
  name: "Steel spear",
  weapon: {
    damage: {
      type: DamageType.Slash,
      amount: 3,
    }
  },
  equippedEffects: [
    {
      custom:
        "When a seen enemy moves from Near to Close distance with you, you may immediately make a free attack against them with the spear.",
    },
  ],
  actions: [
    {
      name: "Pierce",
      description:
        "Deal 3 {{damage:slash}} damage.",
      range: Range.Close,
      areaOfEffect: AreaOfEffect.SingleTarget,
      staminaCost: 0,
      skillType: SkillType.Strength,
    }
  ],
  singleUse: false,
  slots: 2,
  defaultCost: 500,
  itemType: ItemType.Weapon,
};
