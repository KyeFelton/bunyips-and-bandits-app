import { SkillType } from "../../enums/SkillType";
import { SkillProgression } from "../../models/skillProgression";
import {
  Zap,
  ElectricCharge,
  Attract,
  Levitate,
  Electrocute,
  Lightning,
  Discharge,
  MagneticTelekinesis,
} from "../actions";
import { ElectricResistance, LightningRod, StaticSkin } from "../traits";

export const ElectricProgression: SkillProgression = {
  skill: SkillType.Electric,
  unlockables: [
    {
      level: 1,
      actions: [Zap, Attract],
      traits: [],
    },
    {
      level: 2,
      actions: [],
      traits: [ElectricResistance],
    },
    {
      level: 3,
      actions: [MagneticTelekinesis],
      traits: [],
    },
    {
      level: 4,
      actions: [Electrocute],
      traits: [],
    },
    {
      level: 5,
      actions: [Levitate],
      traits: [],
    },
    {
      level: 6,
      actions: [ElectricCharge],
      traits: [],
    },
    {
      level: 7,
      actions: [],
      traits: [LightningRod],
    },
    {
      level: 8,
      actions: [Lightning],
      traits: [],
    },
    {
      level: 9,
      actions: [],
      traits: [StaticSkin],
    },
    {
      level: 10,
      actions: [Discharge],
      traits: [],
    },
  ],
};
