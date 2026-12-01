import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";
import { Action } from "../../models/actions";

export const MirrorDome: Action = {
  name: "Mirror dome",
  description:
    "Manifest an intangible dome that reflects light. Creatures both inside and outside the dome see a mirror. If there is no light source within the dome, then the creatures inside are enveloped in darkness.",
  skillType: SkillType.Radiant,
  range: Range.Near,
  areaOfEffect: AreaOfEffect.Far,
  staminaCost: 1,
  duration: "1 round",
};
