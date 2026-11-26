import { Item } from "../../models/items";
import { ItemType } from "../../enums/ItemType";
import { DamageType } from "../../enums/DamageType";
import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";


export const SteelDagger: Item = {
  name: "Steel dagger",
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
  weapon: {
    damage: {
      type: DamageType.Slash,
      amount: 2,
    }
  },
  singleUse: false,
  slots: 1,
  defaultCost: 50,
  itemType: ItemType.Weapon,
};
