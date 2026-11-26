import { CreatureSize } from "../../enums/CreatureSize";
import { DamageType } from "../../enums/DamageType";
import { Locomotion } from "../../enums/Locomotion";
import { SenseType } from "../../enums/SenseType";
import { SkillType } from "../../enums/SkillType";
import { SpeedRating } from "../../enums/SpeedRating";
import imageSrc from "../../images/kin/hob.png";
import { Kin } from "../../models/kin";
import { Punch } from "../actions";
import { Engloria } from "../ancestries";
import { Goblin } from "../species";

export const Hob: Kin = {
  ancestry: Engloria,
  species: Goblin,
  name: "Hob",
  description:
    "Hard-working goblins native to Engloria who are both friendly and loyal if you stay on their good side, and most comfortable in a rural homestead.",
  imageSrc,
  size: CreatureSize.Small,
  body: 6,
  mind: 5,
  stamina: 7,
  speed: {
    [Locomotion.Run]: SpeedRating.Near,
    [Locomotion.Swim]: SpeedRating.Close,
    [Locomotion.Climb]: SpeedRating.Near,
    [Locomotion.Fly]: SpeedRating.None,
  },
  senses: {
    keen: [SenseType.Sight, SenseType.Hearing],
    poor: [SenseType.Smell],
  },
  armour: {
    [DamageType.Toxic]: 1,
  },
  skillModifiers: {
    [SkillType.Perception]: -2,
    [SkillType.Psychology]: 2,
  },
  actions: [Punch],
};
