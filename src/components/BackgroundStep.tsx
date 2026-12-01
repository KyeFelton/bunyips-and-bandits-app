import { useAtom, useAtomValue, useSetAtom } from "jotai";
import { useCallback, useEffect, useState } from "react";
import { GraduationCap, Package, Star } from "lucide-react";
import {
  backgroundAtom,
  backgroundDataAtom,
  itemsAtom,
  moneyAtom,
} from "./../state/character";
import { AllBackgrounds } from "./../data/backgrounds";
import {
  Background,
  StartingItemGroup,
} from "./../models/backgrounds";
import { InventoryStack, Item } from "./../models/items";
import { ItemType } from "./../enums/ItemType";
import { ItemLocation } from "./../enums/ItemLocation";
import { cn } from "./../utils/cn";
import { ACCESSORY_INDICES, ARMOUR_INDEX, CLOTHES_INDEX, isWearableItem } from "./../utils/items";
import { pascalToSentence } from "./../utils/capitalize";
import { BackgroundIcon } from "./icons/BackgroundIcon";
import { SkillIcon } from "./icons/SkillIcon";
import { SkillType } from "./../enums/SkillType";
import {
  type CarouselApi,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import { RichDescription } from "./RichDescription";

const STARTING_ITEM_PREFIX = "starting_item_";

function itemLocationFor(item: Item): ItemLocation {
  if (isWearableItem(item)) {
    return ItemLocation.Worn;
  }
  return ItemLocation.Carried;
}

function stacksForGroup(group: StartingItemGroup): InventoryStack[] {
  const stacks: InventoryStack[] = [];
  let heldIndex = 0;

  for (const item of group.items) {
    const location = itemLocationFor(item);
    const stack: InventoryStack = {
      id: `${STARTING_ITEM_PREFIX}${item.name}`,
      name: item.name,
      location,
      quantity: 1,
    };
    if (location === ItemLocation.Worn) {
      if (item.itemType === ItemType.Clothing) stack.index = CLOTHES_INDEX;
      if (item.itemType === ItemType.Armour) stack.index = ARMOUR_INDEX;
      else if (item.itemType === ItemType.Accessory)
        stack.index = ACCESSORY_INDICES[0];
    } else if (location === ItemLocation.Held) {
      stack.index = heldIndex;
      heldIndex++;
    }
    stacks.push(stack);
  }

  return stacks;
}

function defaultGroupFor(bg: Background): string | null {
  return bg.startingItems[0].name ?? null;
}

type GroupCardProps = {
  group: StartingItemGroup;
  selected: boolean;
  onSelect: () => void;
};

const GroupCard = ({ group, selected, onSelect }: GroupCardProps) => (
  <button
    type="button"
    onClick={onSelect}
    className={cn(
      "w-full text-left p-4 rounded-lg border-2 transition-colors duration-150 space-y-3 flex flex-col",
      selected
        ? "border-primary bg-primary/10"
        : "border-muted hover:border-primary/50 bg-transparent",
    )}
  >
    <p className="font-semibold">{group.name}</p>
    <div className="space-y-1.5">
      {group.money > 0 && (
        <p className="text-sm">
          {group.money} coins
        </p>
      )}
      {group.items.map((item) => (
        <div key={item.name} className="flex flex-col gap-0.5">
          <div className="flex items-center gap-1.5">
            <span className="text-sm">{item.name}</span>
            {item.itemType && (
              <span className="text-xs px-1.5 py-0.5 rounded bg-muted/50 text-muted-foreground font-medium">
                {pascalToSentence(item.itemType)}
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  </button>
);

export const BackgroundStep = () => {
  const [selectedBackground, setBackground] = useAtom(backgroundAtom);
  const backgroundData = useAtomValue(backgroundDataAtom);
  const setItems = useSetAtom(itemsAtom);
  const setMoney = useSetAtom(moneyAtom);
  const [selectedGroupName, setSelectedGroupName] = useState<string | null>(
    null,
  );
  const [api, setApi] = useState<CarouselApi>();

  const backgroundsArray = Object.values(AllBackgrounds);

  const applyGroup = useCallback(
    (group: StartingItemGroup) => {
      const newStacks = stacksForGroup(group);
      setItems((prev) => [
        ...prev.filter((s) => !s.id.startsWith(STARTING_ITEM_PREFIX)),
        ...newStacks,
      ]);
      setMoney(group.money);
    },
    [setItems, setMoney],
  );

  const handleBackgroundChange = useCallback(
    (backgroundName: string) => {
      setBackground(backgroundName);
      const bg = AllBackgrounds[backgroundName as keyof typeof AllBackgrounds];
      if (!bg) return;
      const defaultGroup = bg.startingItems[0] ?? null;
      setSelectedGroupName(defaultGroup?.name ?? null);
      if (defaultGroup) applyGroup(defaultGroup);
    },
    [setBackground, applyGroup, setMoney],
  );

  const handleGroupSelect = useCallback(
    (group: StartingItemGroup) => {
      setSelectedGroupName(group.name);
      applyGroup(group);
    },
    [applyGroup],
  );

  const onSelect = useCallback(
    (api: CarouselApi) => {
      if (!api) return;
      const name = backgroundsArray[api.selectedScrollSnap()]?.name;
      if (name) handleBackgroundChange(name);
    },
    [handleBackgroundChange, backgroundsArray],
  );

  useEffect(() => {
    if (!api) return;
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api, onSelect]);

  useEffect(() => {
    if (!api || !selectedBackground) return;
    const idx = backgroundsArray.findIndex(
      (b) => b.name === selectedBackground,
    );
    if (idx !== -1) api.scrollTo(idx);
  }, [api, selectedBackground, backgroundsArray]);

  // Sync default group when backgroundData first resolves (e.g. loaded from saved state)
  useEffect(() => {
    if (!backgroundData || selectedGroupName !== null) return;
    const defaultName = defaultGroupFor(backgroundData);
    setSelectedGroupName(defaultName);
    const defaultGroup = backgroundData.startingItems[0];
    if (defaultGroup) applyGroup(defaultGroup);
  }, [backgroundData, selectedGroupName, applyGroup]);

  return (
    <div className="space-y-6">
      {/* Background Carousel */}
      <div className="relative px-16">
        <div className="flex h-[220px] items-center lg:h-[280px]">
          <Carousel
            opts={{ align: "center", loop: true }}
            setApi={setApi}
            className="mx-auto w-full max-w-[700px] xl:max-w-none"
          >
            <CarouselContent>
              {backgroundsArray.map((backgroundItem) => (
                <CarouselItem
                  key={backgroundItem.name}
                  className="flex basis-3/4 cursor-pointer items-center justify-center sm:basis-1/2 md:basis-1/3 xl:basis-1/4"
                  onClick={() => {
                    const idx = backgroundsArray.findIndex(
                      (b) => b.name === backgroundItem.name,
                    );
                    if (idx !== -1) {
                      api?.scrollTo(idx);
                      handleBackgroundChange(backgroundItem.name);
                    }
                  }}
                >
                  <div className="flex flex-col justify-center items-center gap-2">
                    <div
                      className={cn(
                        "rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center h-36 w-36 lg:h-44 lg:w-44",
                        backgroundItem.name === selectedBackground
                          ? "opacity-100"
                          : "opacity-50",
                      )}
                    >
                      <BackgroundIcon
                        name={backgroundItem.name}
                        className={cn(
                          "transition-all duration-300 ease-in-out ",
                          backgroundItem.name === selectedBackground
                            ? "h-16 w-16 lg:h-20 lg:w-20"
                            : "h-14 w-14 lg:h-16 lg:w-16",
                        )}
                      />
                    </div>
                    <span
                      className={cn(
                        "font-medium",
                        backgroundItem.name !== selectedBackground
                          ? "text-md text-muted-foreground/50"
                          : "text-lg",
                      )}
                    >
                      {backgroundItem.name}
                    </span>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </div>

      {backgroundData && (
        <>
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="space-y-4">
              {/* Background Description */}
              <div className="rounded-lg bg-primary/10 p-3 h-full">
                <h4 className="mb-2 text-lg font-semibold">
                  {backgroundData.name}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {backgroundData.description}
                </p>
              </div>
            </div>

            <div className="space-y-4 lg:pl-4">
              {/* Starting Skill Levels */}
              <section>
                <h3 className="mb-3 flex items-center gap-2 font-semibold">
                  <GraduationCap className="h-5 w-5" />
                  Expertise
                </h3>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {backgroundData.startingSkillLevels.length === 0 && (
                    <p className="text-sm text-muted-foreground">
                      No expertise skills
                    </p>
                  )}
                  {backgroundData.startingSkillLevels.map((skillLevel) => (
                    <div
                      key={skillLevel.skill}
                      className="flex items-center gap-1 text-sm text-muted-foreground"
                    >
                      <SkillIcon type={skillLevel.skill as SkillType} />
                      <span>{skillLevel.skill}:</span>
                      <span className="text-foreground">
                        Level {skillLevel.level}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Traits */}
              <section className="space-y-3 border-t border-muted-foreground/20 pt-4">
                <h3 className="flex items-center gap-2 font-semibold">
                  <Star className="h-5 w-5" />
                  Trait
                </h3>
                <div className="space-y-3">
                  {backgroundData.traits.length === 0 && (
                    <p className="text-sm text-muted-foreground">No traits</p>
                  )}
                  {backgroundData.traits.map((trait, index) => (
                    <div key={index}>
                      <p className="text-sm text-muted-foreground">
                        <RichDescription text={trait.description} />
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
          {/* Starting Items */}
          <section className="space-y-3 border-t border-muted-foreground/20 pt-4 lg:border-none lg:pt-0">
            <h3 className="flex items-center gap-2 font-semibold">
              <Package className="h-5 w-5" />
              Starting Items
            </h3>
            <p className="text-sm text-muted-foreground">
              Choose your starting gear
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {backgroundData.startingItems.map((group) => (
                <GroupCard
                  key={group.name}
                  group={group}
                  selected={selectedGroupName === group.name}
                  onSelect={() => handleGroupSelect(group)}
                />
              ))}
            </div>
          </section>
        </>)}
    </div>
  );
};
