import { Item } from "../../models/items";
import { ItemType } from "../../enums/ItemType";
import { DamageType } from "../../enums/DamageType";
import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";

export const Hammer: Item = {
  name: "Hammer",
  description:
    "A heavy iron-headed work hammer useful for driving nails. Deals 2 {{damage:force}} damage when wielded.",
  weapon: {
    damage: {
      type: DamageType.Force,
      amount: 2,
    }
  },
  actions: [
    {
      name: "Hammer",
      description:
        "Deal 2 {{damage:force}} damage.",
      range: Range.Close,
      areaOfEffect: AreaOfEffect.SingleTarget,
      staminaCost: 0,
      skillType: SkillType.Strength,
    }
  ],
  singleUse: false,
  slots: 1,
  itemType: ItemType.Tool,
};
