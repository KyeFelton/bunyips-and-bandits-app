import { AreaOfEffect } from "../../enums/AreaOfEffect";
import { Range } from "../../enums/Range";
import { SkillType } from "../../enums/SkillType";
import { Action } from "../../models/actions";

export const Burst: Action = {
  name: "Burst",
  description:
    "Violently expel tissue from your body as you morph into a smaller creature. Modify your base stats to the species that you morph into. This action cannot be performed if you are tiny sized. Close creatures take 3 {{damage:force}} damage, are stunned and lose {{sense:smell}} for one round. If applicable, they must also pass a medium {{skill:willpower}} check else attempt to flee.",
  range: Range.Self,
  areaOfEffect: AreaOfEffect.Close,
  staminaCost: 2,
  skillType: SkillType.Biotic,
};
