import { Item } from "../../models/items";
import { ItemType } from "../../enums/ItemType";
import { DamageType } from "../../enums/DamageType";
import { Locomotion } from "../../enums/Locomotion";
import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";

export const WindSpearOfCassreina: Item = {
  name: "Wind Spear of Cassreina",
  description:
    "A spear believed to be the weapon gifted by Eva to Cassreina to fight the Night Dragon. Made of an unknown, silver metal, and decorated with symbols of wind.",
  weapon: {
    damage: {
      type: DamageType.Slash,
      amount: 5,
    }
  },
  equippedEffects: [
    {
      speed: {
        locomotion: Locomotion.Run,
        increase: true,
      },
    },
    {
      speed: {
        locomotion: Locomotion.Swim,
        increase: true,
      },
    },
    {
      speed: {
        locomotion: Locomotion.Climb,
        increase: true,
      },
    },
    {
      speed: {
        locomotion: Locomotion.Fly,
        increase: true,
      },
    },
    {
      custom:
        "When a seen enemy moves from Near to Close distance with you, you may immediately make a free attack against them with the spear.",
    },
  ],
  actions: [
    {
      name: "Pierce",
      description:
        "Deal 5 {{damage:slash}} damage.",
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
