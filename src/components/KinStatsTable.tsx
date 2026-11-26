import { Locomotion } from "../enums/Locomotion";
import { SkillType } from "../enums/SkillType";
import { SpeedRating } from "../enums/SpeedRating";
import { Kin } from "../models/kin";
import { ActionIcon } from "./icons/ActionIcon";
import { BodyIcon, MindIcon } from "./icons/HealthIcon";
import { SenseIcon } from "./icons/SenseIcon";
import { SkillIcon } from "./icons/SkillIcon";
import { SpeedIcon } from "./icons/SpeedIcon";

type Props = {
  kin: Kin;
};

const groupCellClass =
  "bg-muted/30 font-semibold px-3 border-r border-border align-middle";
const statCellClass = "px-3 border-r border-border";
const valueCellClass = "px-3";

export function KinStatsTable({ kin }: Props) {
  const speedEntries = Object.entries(kin.speed).filter(
    ([, v]) => v !== SpeedRating.None
  );
  const skillEntries = Object.entries(kin.skillModifiers);
  const senses = kin.senses.keen.map(sense => ({ type: sense, rating: "Keen" }))
    .concat(kin.senses.poor.map(sense => ({ type: sense, rating: "Poor" })))

  return (
    <div className="prose border-t overflow-hidden text-sm">
      <table className="w-full">
        <tbody className="">
          {/* Health */}
          <tr>
            <td rowSpan={3} className={groupCellClass}>
              Health
            </td>
            <td className={statCellClass}><BodyIcon /> Body</td>
            <td className={valueCellClass}>{kin.body}</td>
          </tr>
          <tr>
            <td className={statCellClass}><MindIcon /> Mind</td>
            <td className={valueCellClass}>{kin.mind}</td>
          </tr>
          <tr>
            <td className={statCellClass}><ActionIcon type={"stamina"} /> Stamina</td>
            <td className={valueCellClass}>{kin.stamina}</td>
          </tr>

          {/* Speed */}
          {speedEntries.map(([locomotion, rating], i) => (
            <tr key={locomotion}>
              {i === 0 && (
                <td rowSpan={speedEntries.length} className={groupCellClass}>
                  Speed
                </td>
              )}
              <td className={statCellClass}><SpeedIcon type={locomotion as Locomotion} /> {locomotion}</td>
              <td className={valueCellClass}>{rating}</td>
            </tr>
          ))}

          {/* Senses */}
          {senses.map((sense, i) => {
            return (
              <tr key={sense.type}>
                {i === 0 && (
                  <td rowSpan={senses.length} className={groupCellClass}>
                    Senses
                  </td>
                )}
                <td className={statCellClass}><SenseIcon type={sense.type} /> {sense.type}</td>
                <td className={valueCellClass}>{sense.rating}</td>
              </tr>
            );
          })}

          {/* Skills */}
          {skillEntries.map(([skill, value], i) => (
            <tr key={skill}>
              {i === 0 && (
                <td rowSpan={skillEntries.length} className={groupCellClass}>
                  Skill Bonuses
                </td>
              )}
              <td className={statCellClass}><SkillIcon type={skill as SkillType} /> {skill}</td>
              <td className={valueCellClass}>
                {(value ?? 0) > 0 ? `+${value}` : String(value)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
