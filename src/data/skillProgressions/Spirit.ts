import { SkillType } from "../../enums/SkillType";
import { SkillProgression } from "../../models/skillProgression";
import {
  GuardianAngel,
  Avenge,
  SummonBeast,
  SpectralHands,
  SummonHorde,
  Sanctuary,
  Resurrect,
  GraspOfDeath,
  Commune,
  SpiritLink,
  SpiritProjection,
} from "../actions";
import { ParanormalSense } from "../traits";

export const SpiritProgression: SkillProgression = {
  skill: SkillType.Spirit,
  unlockables: [
    {
      level: 1,
      actions: [Commune],
      traits: [ParanormalSense],
    },
    {
      level: 2,
      actions: [SpectralHands],
      traits: [],
    },
    {
      level: 3,
      actions: [GuardianAngel],
      traits: [],
    },
    {
      level: 4,
      actions: [SpiritLink],
      traits: [],
    },
    {
      level: 5,
      actions: [SummonBeast],
      traits: [],
    },
    {
      level: 6,
      actions: [SpiritProjection],
      traits: [],
    },
    {
      level: 7,
      actions: [Avenge],
      traits: [],
    },
    {
      level: 8,
      actions: [Sanctuary],
      traits: [],
    },
    {
      level: 9,
      actions: [SummonHorde],
      traits: [],
    },
    {
      level: 10,
      actions: [GraspOfDeath, Resurrect],
      traits: [],
    },
  ],
};
