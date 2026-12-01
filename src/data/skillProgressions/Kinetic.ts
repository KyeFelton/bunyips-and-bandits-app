import { SkillType } from "../../enums/SkillType";
import { SkillProgression } from "../../models/skillProgression";
import {
  Telekinesis,
  Gust,
  Fly,
  Cyclone,
  Catapult,
  Tornado,
  TidalWave,
} from "../actions";
import { Rifle } from "../actions/Rifle";
import { Barometer, Boomerang, Telekinetic, WindShield } from "../traits";

export const KineticProgression: SkillProgression = {
  skill: SkillType.Kinetic,
  unlockables: [
    {
      level: 1,
      actions: [Telekinesis, Gust],
      traits: [],
    },
    {
      level: 2,
      actions: [],
      traits: [Barometer, Boomerang],
    },
    {
      level: 3,
      actions: [Rifle],
      traits: [],
    },
    {
      level: 4,
      actions: [Fly],
      traits: [],
    },
    {
      level: 5,
      actions: [Cyclone],
      traits: [],
    },
    {
      level: 6,
      actions: [Catapult],
      traits: [],
    },
    {
      level: 7,
      actions: [],
      traits: [Telekinetic],
    },
    {
      level: 8,
      actions: [TidalWave],
      traits: [],
    },
    {
      level: 9,
      actions: [],
      traits: [WindShield],
    },
    {
      level: 10,
      actions: [Tornado],
      traits: [],
    },
  ],
};
