import { Item } from "../../models/items";
import { ItemType } from "../../enums/ItemType";
import { DamageType } from "../../enums/DamageType";
import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";

export const SteelMace: Item = {
  name: "Steel mace",
  weapon: {
    damage: {
      type: DamageType.Force,
      amount: 3,
    }
  },
  actions: [
    {
      name: "Clobber",
      description:
        "Deal 3 {{damage:force}} damage.",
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
