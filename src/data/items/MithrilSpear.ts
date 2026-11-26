import { Item } from "../../models/items";
import { ItemType } from "../../enums/ItemType";
import { DamageType } from "../../enums/DamageType";
import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";

export const MithrilSpear: Item = {
  name: "Mithril spear",
  weapon: {
    damage: {
      type: DamageType.Slash,
      amount: 4,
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
        "Deal 4 {{damage:slash}} damage.",
      range: Range.Close,
      areaOfEffect: AreaOfEffect.SingleTarget,
      staminaCost: 0,
      skillType: SkillType.Strength,
    }
  ],
  singleUse: false,
  slots: 2,
  defaultCost: 1200,
  itemType: ItemType.Weapon,
};
