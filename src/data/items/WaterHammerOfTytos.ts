import { DamageType } from "../../enums/DamageType";
import { Item } from "../../models/items";
import { ItemType } from "../../enums/ItemType";
import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";

export const WaterHammerOfTytos: Item = {
  name: "Water Hammer of Tytos",
  description:
    "A warhammer believed to be the weapon gifted by Eva to Tytos to fight the Night Dragon. Made of an unknown, marine blue metal, and decorated with symbols of water.",
  weapon: {
    damage: {
      type: DamageType.Force,
      amount: 5,
    }
  },
  equippedEffects: [
    {
      armour: {
        damageType: DamageType.Fire,
        bonus: 1,
      },
    },
    {
      armour: {
        damageType: DamageType.Electric,
        bonus: 1,
      },
    },
    {
      armour: {
        damageType: DamageType.Toxic,
        bonus: 1,
      },
    },
    {
      armour: {
        damageType: DamageType.Slash,
        bonus: 1,
      },
    },
    {
      armour: {
        damageType: DamageType.Force,
        bonus: 1,
      },
    },
  ],
  actions: [
    {
      name: "Clobber",
      description:
        "Deal 5 {{damage:force}} damage.",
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
