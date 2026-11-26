import { DamageType } from "../../enums/DamageType";
import { Item } from "../../models/items";
import { ItemType } from "../../enums/ItemType";
import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";

export const LightningSwordOfRollo: Item = {
  name: "Lightning Sword of Rollo",
  description:
    `A legendary sword believed to be the weapon gifted by Eva to Rollo to fight the Night Dragon. The sword is made of an unknown, electric blue metal, and decorated with symbols of lightning.`,
  weapon: {
    damage: {
      type: DamageType.Slash,
      amount: 5,
    }
  },
  equippedEffects: [
    {
      custom: `On the first attack of each combat, deals an additional 5 {{damage:electric}} damage.`,
    },
  ],
  actions: [
    {
      name: "Slash",
      description:
        "Deal 5 {{damage:slash}} damage. If this is your first attack of the combat, deal an additional 5 {{damage:electric}} damage.",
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
