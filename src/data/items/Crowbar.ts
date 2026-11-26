import { Item } from "../../models/items";
import { ItemType } from "../../enums/ItemType";
import { DamageType } from "../../enums/DamageType";
import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";

export const Crowbar: Item = {
  name: "Crowbar",
  description: "Grants advantage on checks to pry open stuck objects.",
  weapon: {
    damage: {
      type: DamageType.Force,
      amount: 2,
    }
  },
  actions: [
    {
      name: "Clobber",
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
  defaultCost: 10,
  itemType: ItemType.Tool,
};
