import { useAtom, useSetAtom } from "jotai";
import {
  kinAtom,
  currentBodyAtom,
  currentMindAtom,
  currentStaminaAtom,
  languagesAtom,
} from "../state/character";
import { Heart, ChartNoAxesColumn, ArrowLeftRight, Radio } from "lucide-react";
import { SkillIcon } from "./icons/SkillIcon";
import { Locomotion } from "../enums/Locomotion";
import { SpeedIcon } from "./icons/SpeedIcon";
import { SenseIcon } from "./icons/SenseIcon";
import { SenseType } from "../enums/SenseType";
import { SkillType } from "../enums/SkillType";
import { SpeciesHealthBar } from "./SpeciesHealthBar";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "./ui/carousel";
import { cn } from "../utils/cn";
import { useCallback, useEffect, useState } from "react";
import { SpeedRating } from "../enums/SpeedRating";
import { Kin } from "../models/kin";
import { AllKin } from "../data/kin";

const KIN_OPTIONS: Kin[] = Object.values(AllKin).sort((a, b) =>
  a.name.localeCompare(b.name),
);

export const KinStep = () => {
  const [kin, setKin] = useAtom(kinAtom);
  const setCurrentBody = useSetAtom(currentBodyAtom);
  const setCurrentMind = useSetAtom(currentMindAtom);
  const setCurrentStamina = useSetAtom(currentStaminaAtom);
  const setLanguages = useSetAtom(languagesAtom);
  const [api, setApi] = useState<CarouselApi>();

  const handleKinChange = useCallback(
    (kinOption: Kin) => {
      setCurrentBody(kinOption.body);
      setCurrentMind(kinOption.mind);
      setCurrentStamina(kinOption.stamina);
      setLanguages(kinOption.languages);
      setKin(kinOption);
    },
    [setCurrentBody, setCurrentMind, setCurrentStamina, setLanguages, setKin],
  );

  const onSelect = useCallback(
    (api: CarouselApi) => {
      if (!api) return;
      const option = KIN_OPTIONS[api.selectedScrollSnap()];
      if (option) {
        handleKinChange(option);
      }
    },
    [handleKinChange],
  );

  useEffect(() => {
    if (!api) return;
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api, onSelect]);

  useEffect(() => {
    if (!api || !kin) return;
    const selectedIndex = KIN_OPTIONS.findIndex(
      (option) => option.name === kin.name,
    );
    if (selectedIndex !== -1 && api.selectedScrollSnap() !== selectedIndex) {
      api.scrollTo(selectedIndex);
    }
  }, [api, kin]);

  return (
    <div className="space-y-4 lg:space-y-3">
      <div>
        <div className="relative px-16">
          <div className="flex h-[220px] items-center lg:h-[280px]">
            <Carousel
              opts={{
                align: "center",
                loop: true,
              }}
              setApi={setApi}
              className="mx-auto w-full max-w-[700px] xl:max-w-none"
            >
              <CarouselContent>
                {KIN_OPTIONS.map((option, index) => {
                  const isSelected = option.name === kin.name;
                  return (
                    <CarouselItem
                      key={option.name}
                      className="flex basis-3/4 cursor-pointer items-center justify-center sm:basis-1/2 md:basis-1/3 xl:basis-1/4"
                      onClick={() => {
                        api?.scrollTo(index);
                        handleKinChange(option);
                      }}
                    >
                      <div className="flex flex-col justify-center items-center gap-2">
                        <div
                          className={cn(
                            "transition-all duration-300 ease-in-out h-36 w-36 lg:h-44 lg:w-44 ",
                            isSelected ? "opacity-100" : "opacity-50",
                          )}
                        >
                          <img
                            src={option.imageSrc}
                            alt={option.name}
                            className="w-full h-full object-contain rounded-lg"
                          />
                        </div>
                        <span
                          className={cn(
                            "font-medium text-center",
                            !isSelected
                              ? "text-md text-muted-foreground/50"
                              : "text-lg",
                          )}
                        >
                          {option.name}
                        </span>
                      </div>
                    </CarouselItem>
                  );
                })}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>
        </div>
      </div>

      {kin && (
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="space-y-4">
            <div className="rounded-lg bg-primary/10 p-3">
              <h4 className="font-semibold text-lg">{kin.name}</h4>
              <p className="text-sm text-muted-foreground mb-2">
                {kin.species.name} <strong>·</strong> {kin.ancestry}
              </p>
              <p className="text-sm text-muted-foreground">{kin.description}</p>
            </div>

            {/* Base Stats */}
            <section className="space-y-2">
              <h3 className="mb-2 flex items-center gap-2 font-semibold">
                <Heart className="h-5 w-5 text-danger" />
                Health
              </h3>
              <div className="space-y-2">
                <div>
                  <div className="mb-1 flex items-center space-x-2">
                    <div className="text-sm font-medium">Body</div>
                    <div className="text-sm font-semibold">{kin.body}</div>
                  </div>
                  <SpeciesHealthBar
                    value={kin.body}
                    maxValue={10}
                    color="danger"
                  />
                </div>
                <div>
                  <div className="mb-1 flex items-center space-x-2">
                    <div className="text-sm font-medium">Mind</div>
                    <div className="text-sm font-semibold">{kin.mind}</div>
                  </div>
                  <SpeciesHealthBar
                    value={kin.mind}
                    maxValue={10}
                    color="good"
                  />
                </div>
                <div>
                  <div className="mb-1 flex items-center space-x-2">
                    <div className="text-sm font-medium">Stamina</div>
                    <div className="text-sm font-semibold">{kin.stamina}</div>
                  </div>
                  <SpeciesHealthBar
                    value={kin.stamina}
                    maxValue={10}
                    color="info"
                  />
                </div>
              </div>
            </section>
          </div>

          <div className="border-t border-muted-foreground/20 pt-4 lg:border-none lg:pt-0 divide-y divide-muted-foreground/20 lg:pl-4">
            {/* Speed */}
            <section className="space-y-3 pb-3">
              <h3 className="mb-2 flex items-center gap-2 font-semibold">
                <ArrowLeftRight className="h-5 w-5" />
                Speed
              </h3>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                {Object.entries(kin.speed)
                  .filter(([, value]) => value !== SpeedRating.None)
                  .map(([type, value]) => (
                    <div
                      key={type}
                      className="flex items-center gap-1 text-muted-foreground text-sm"
                    >
                      <SpeedIcon type={type as Locomotion} />
                      <span>{type}:</span>
                      <span className="text-foreground">{value === SpeedRating.None ? "-" : String(value)}</span>
                    </div>
                  ))}
              </div>
            </section>

            {/* Senses */}
            <section className="space-y-3 py-3">
              <h3 className="mb-2 flex items-center gap-2 font-semibold">
                <Radio className="h-5 w-5" />
                Senses
              </h3>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                {[
                  SenseType.Sight,
                  SenseType.InfraredSight,
                  SenseType.Hearing,
                  SenseType.TremorHearing,
                  SenseType.Smell,
                ]
                  .filter(
                    (type) =>
                      kin.senses.keen.includes(type) ||
                      kin.senses.poor.includes(type),
                  )
                  .map((type) => (
                    <div
                      key={type}
                      className="flex items-center gap-1 text-muted-foreground text-sm"
                    >
                      <SenseIcon type={type} />
                      <span>{type}:</span>
                      <span className="text-foreground">
                        {kin.senses.keen.includes(type)
                          ? "Keen"
                          : kin.senses.poor.includes(type)
                            ? "Poor"
                            : "-"}
                      </span>
                    </div>
                  ))}
              </div>
            </section>

            {/* Skills */}
            <section className="space-y-3 pt-3">
              <h3 className="mb-2 flex items-center gap-2 font-semibold">
                <ChartNoAxesColumn className="h-5 w-5" />
                Skill Modifiers
              </h3>
              {Object.keys(kin.skillModifiers).length > 0 ? (
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                  {Object.entries(kin.skillModifiers).map(
                    ([skill, value]) => (
                      <div
                        key={skill}
                        className="flex items-center gap-1 text-muted-foreground text-sm"
                      >
                        <SkillIcon type={skill as SkillType} />
                        <span>{skill}:</span>
                        <span className="text-foreground">{value > 0 ? `+${value}` : String(value)}</span>
                      </div>
                    ),
                  )}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground h-[48px]">
                  No skill modifiers
                </p>
              )}
            </section>
          </div>

          {/* Armour */}
          {/* <div className="space-y-4 pt-6 border-t border-muted-foreground/20">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Armour
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-4">
              {Object.entries(kin.armour).map(([type, value]) => (
                <div key={type} className="flex items-center gap-2">
                  <ArmourIcon type={type as DamageType} size={16} />
                  <div>
                    <div className="text-sm font-medium">{type}</div>
                    <div>
                      {value > 0 ? `+${value}` : value < 0 ? value : "-"}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div> */}
        </div>
      )}
    </div>
  );
};
