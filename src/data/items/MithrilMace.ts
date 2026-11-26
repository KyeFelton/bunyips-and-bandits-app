import { Item } from "../../models/items";
import { ItemType } from "../../enums/ItemType";
import { DamageType } from "../../enums/DamageType";
import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";

export const MithrilMace: Item = {
  name: "Mithril mace",
  weapon: {
    damage: {
      type: DamageType.Force,
      amount: 4,
    }
  },
  actions: [
    {
      name: "Clobber",
      description:
        "Deal 4 {{damage:force}} damage.",
      range: Range.Close,
      areaOfEffect: AreaOfEffect.SingleTarget,
      staminaCost: 0,
      skillType: SkillType.Strength,
    }
  ],
  singleUse: false,
  slots: 1,
  defaultCost: 1200,
  itemType: ItemType.Weapon,
};
