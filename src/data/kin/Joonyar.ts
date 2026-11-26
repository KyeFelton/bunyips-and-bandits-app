import { CreatureSize } from "../../enums/CreatureSize";
import { Locomotion } from "../../enums/Locomotion";
import { SenseType } from "../../enums/SenseType";
import { SkillType } from "../../enums/SkillType";
import { SpeedRating } from "../../enums/SpeedRating";
import imageSrc from "../../images/kin/joonyar.png";
import { Kin } from "../../models/kin";
import { Punch } from "../actions";
import { Downunda } from "../ancestries";
import { Delver } from "../species";

export const Joonyar: Kin = {
  ancestry: Downunda,
  species: Delver,
  name: "Joonyar",
  description:
    "Mysterious folk that hide behind shell masks and survive in the radioactive, underground lakes of Downunda.",
  imageSrc,
  size: CreatureSize.Small,
  body: 4,
  mind: 6,
  stamina: 8,
  speed: {
    [Locomotion.Run]: SpeedRating.Near,
    [Locomotion.Swim]: SpeedRating.Near,
    [Locomotion.Climb]: SpeedRating.Close,
    [Locomotion.Fly]: SpeedRating.None,
  },
  senses: {
    keen: [SenseType.Sight, SenseType.Hearing],
    poor: [SenseType.Smell],
  },
  armour: {},
  skillModifiers: {
    [SkillType.Strength]: -2,
    [SkillType.Agility]: 1,
    [SkillType.Dexterity]: 1,
    [SkillType.Stealth]: 1,
  },
  actions: [Punch],
};
