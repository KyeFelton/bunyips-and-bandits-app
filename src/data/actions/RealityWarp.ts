import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";
import { Action } from "../../models/actions";

export const RealityWarp: Action = {
    name: "Reality warp",
    description:
        "Alter the appearance of the world around you. You could change a wasteland to a forest, hide an entire building, or make the world look like its on fire. The changes appear real to all creatures, however physical interaction reveals that it is just an illusion.",
    skillType: SkillType.Psychic,
    range: Range.Near,
    areaOfEffect: AreaOfEffect.Far,
    staminaCost: 2,
    duration: "1 round"
};
