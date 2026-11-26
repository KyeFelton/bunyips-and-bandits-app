import { Item } from "../../models/items";
import { ItemType } from "../../enums/ItemType";
import { DamageType } from "../../enums/DamageType";
import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";

export const Scythe: Item = {
  name: "Scythe",
  description:
    "A long-handled farming tool with a curved blade.",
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
  slots: 1,
  itemType: ItemType.Weapon,
};
