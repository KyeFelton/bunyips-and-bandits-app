import { Item } from "../../models/items";
import { ItemType } from "../../enums/ItemType";
import { DamageType } from "../../enums/DamageType";
import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";

export const SteelSword: Item = {
  name: "Steel sword",
  weapon: {
    damage: {
      type: DamageType.Slash,
      amount: 3,
    }
  },
  actions: [
    {
      name: "Slash",
      description:
        "Deal 3 {{damage:slash}} damage.",
      range: Range.Close,
      areaOfEffect: AreaOfEffect.SingleTarget,
      staminaCost: 0,
      skillType: SkillType.Strength,
    }
  ],
  singleUse: false,
  slots: 1,
  defaultCost: 500,
  itemType: ItemType.Weapon,
};
