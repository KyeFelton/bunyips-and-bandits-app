import { Item } from "../../models/items";
import { ItemType } from "../../enums/ItemType";
import { DamageType } from "../../enums/DamageType";
import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";

export const Pickaxe: Item = {
  name: "Pickaxe",
  description:
    "A heavy iron pick used for breaking rock. ",
  weapon: {
    damage: {
      type: DamageType.Force,
      amount: 2,
    }
  },
  actions: [
    {
      name: "Hack",
      description:
        "Deal 2 {{damage:force}} damage.",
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
