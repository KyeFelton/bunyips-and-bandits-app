import { SkillType } from "../../enums/SkillType";
import { SkillProgression } from "../../models/skillProgression";
import {
  GlowingOrb,
  Disguise,
  HeatRay,
  BlindingFlash,
  Apparition,
  Invisibility,
  MirrorDome,
  SolarFlare,
  RealityWarp,
} from "../actions";
import { InfraredSight, Photosynthetic, RadiantAura } from "../traits";

export const RadiantProgression: SkillProgression = {
  skill: SkillType.Radiant,
  unlockables: [
    {
      level: 1,
      actions: [GlowingOrb, BlindingFlash],
      traits: [],
    },
    {
      level: 2,
      actions: [Disguise],
      traits: [InfraredSight],
    },
    {
      level: 3,
      actions: [HeatRay],
      traits: [],
    },
    {
      level: 4,
      actions: [MirrorDome],
      traits: [],
    },
    {
      level: 5,
      actions: [Invisibility],
      traits: [],
    },
    {
      level: 6,
      actions: [Apparition],
      traits: [],
    },
    {
      level: 7,
      actions: [],
      traits: [Photosynthetic],
    },
    {
      level: 8,
      actions: [SolarFlare],
      traits: [],
    },
    {
      level: 9,
      actions: [],
      traits: [RadiantAura],
    },
    {
      level: 10,
      actions: [RealityWarp],
      traits: [],
    },
  ],
};
