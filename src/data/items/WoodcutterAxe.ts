import { Item } from "../../models/items";
import { ItemType } from "../../enums/ItemType";
import { DamageType } from "../../enums/DamageType";
import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";

export const WoodcutterAxe: Item = {
  name: "Woodcutter's axe",
  description:
    "A broad-headed felling axe built for splitting timber.",
  weapon: {
    damage: {
      type: DamageType.Slash,
      amount: 2,
    }
  },
  actions: [
    {
      name: "Slash",
      description:
        "Deal 2 {{damage:slash}} damage.",
      range: Range.Close,
      areaOfEffect: AreaOfEffect.SingleTarget,
      staminaCost: 0,
      skillType: SkillType.Strength,
    }
  ],
  singleUse: false,
  slots: 2,
  itemType: ItemType.Weapon,
};
