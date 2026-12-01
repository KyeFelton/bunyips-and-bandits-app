import { SkillType } from "../../enums/SkillType";
import { SkillProgression } from "../../models/skillProgression";
import {
  Amplify,
  Shriek,
  Silence,
  FakeNoise,
  SonicBoom,
  SonicCharge,
  Pulverise,
  Earthquake,
} from "../actions";
import { TremorHearing, Rockstar, IronEars, Mimicry, Ultrasound, Echolocation } from "../traits";

export const SonicProgression: SkillProgression = {
  skill: SkillType.Sonic,
  unlockables: [
    {
      level: 1,
      actions: [Amplify],
      traits: [TremorHearing],
    },
    {
      level: 2,
      actions: [Shriek],
      traits: [Mimicry],
    },
    {
      level: 3,
      actions: [],
      traits: [Echolocation, Ultrasound],
    },
    {
      level: 4,
      actions: [FakeNoise],
      traits: [],
    },
    {
      level: 5,
      actions: [Silence],
      traits: [],
    },
    {
      level: 6,
      actions: [SonicBoom],
      traits: [],
    },
    {
      level: 7,
      actions: [],
      traits: [IronEars],
    },
    {
      level: 8,
      actions: [Earthquake],
      traits: [],
    },
    {
      level: 9,
      actions: [],
      traits: [Rockstar],
    },
    {
      level: 10,
      actions: [Pulverise],
      traits: [],
    },
  ],
};
