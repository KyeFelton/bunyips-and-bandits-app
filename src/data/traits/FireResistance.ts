import { DamageType } from "../../enums/DamageType";
import { Trait } from "./../../models/traits";

export const FireResistance: Trait = {
  name: "Fire resistant",
  description: "Gain 2 {{damage:fire}} armour. You cannot catch fire.",
  effects: [
    {
      armour: {
        damageType: DamageType.Fire,
        bonus: 2,
      },
    },
  ],
};
