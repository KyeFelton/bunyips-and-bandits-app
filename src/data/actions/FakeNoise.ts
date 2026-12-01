import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";
import { Action } from "../../models/actions";

export const FakeNoise: Action = {
  name: "Fake noise",
  description:
    "Manifest an auditory illusion of a noise or creature's voice in the distance. The illusion appears real to all creatures, however close inspection will reveal it to be magically crafted.",
  skillType: SkillType.Sonic,
  range: Range.Near,
  areaOfEffect: AreaOfEffect.SingleTarget,
  staminaCost: 1,
  duration: "1 round",
};
