import { Item } from "../../models/items";
import { ItemType } from "../../enums/ItemType";
import { DamageType } from "../../enums/DamageType";
import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";

export const BreadKnife: Item = {
  name: "Bread knife",
  description:
    "A sturdy knife for cutting bread.",
  weapon: {
    damage: {
      type: DamageType.Slash,
      amount: 2,
    }
  },
  actions: [
    {
      name: "Stab",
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
