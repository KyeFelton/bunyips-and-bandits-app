import { Item } from "../../models/items";
import { ItemType } from "../../enums/ItemType";
import { DamageType } from "../../enums/DamageType";
import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";

export const WindstoneClub: Item = {
  name: "Windstone club",
  weapon: {
    damage: {
      type: DamageType.Force,
      amount: 2,
    }
  },
  equippedEffects: [
    {
      custom: "Your target is knocked back a Near distance if large sized or smaller.",
    },
  ],
  actions: [
    {
      name: "Clobber",
      description:
        "Deal take 2 {{damage:force}} damage. If your opponent is large sized or smaller, they are pushed back a Near distance.",
      range: Range.Close,
      areaOfEffect: AreaOfEffect.SingleTarget,
      staminaCost: 0,
      skillType: SkillType.Strength,
    }
  ],
  singleUse: false,
  slots: 2,
  defaultCost: 2000,
  itemType: ItemType.Weapon,
};
