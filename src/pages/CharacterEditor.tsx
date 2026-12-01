import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAtom, useSetAtom } from "jotai";
import { Button } from "../components/ui/button";
import {
  ChevronLeft,
  ChevronRight,
  Fingerprint,
  ScrollText,
  Sparkles,
  UserRoundPen,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
} from "../components/ui/dialog";
import { saveFileAtom, focalCharacterIdAtom } from "../state/saveFile";
import { nameAtom } from "../state/character";
import { KinStep } from "../components/KinStep";
import { DescriptionStep } from "../components/DescriptionStep";
import { MagicStep } from "../components/MagicStep";
import { BackgroundStep } from "../components/BackgroundStep";
import { useLoadCharacterFromUrl } from "../hooks/useLoadCharacterFromUrl";

const steps = [
  {
    title: "Select your kin",
    icon: Fingerprint,
    component: KinStep,
  },
  {
    title: "Choose your background",
    icon: ScrollText,
    component: BackgroundStep,
  },
  {
    title: "Pick a magic skill",
    icon: Sparkles,
    component: MagicStep,
  },
  {
    title: "Describe your character",
    icon: UserRoundPen,
    component: DescriptionStep,
  },
];

export const CharacterEditor = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const stepContentRef = useRef<HTMLDivElement>(null);
  const isLastStep = currentStep === steps.length - 1;
  const isFirstStep = currentStep === 0;

  useEffect(() => {
    stepContentRef.current?.scrollTo(0, 0);
  }, [currentStep]);
  const navigate = useNavigate();
  const StepComponent = steps[currentStep].component;
  const setSaveFile = useSetAtom(saveFileAtom);
  const [focalCharacterId] = useAtom(focalCharacterIdAtom);
  const [name, setName] = useAtom(nameAtom);

  useLoadCharacterFromUrl();

  const handleNext = () => {
    if (isLastStep) {
      if (name.trim() === "") {
        setName("No name");
      }

      navigate(-1);
    } else {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (isFirstStep) {
      handleClose();
    } else {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleClose = () => {
    // Delete the character if exiting without completing
    if (focalCharacterId) {
      setSaveFile((prev) => {
        const characters = { ...prev.characters };
        delete characters[focalCharacterId];
        return { ...prev, characters };
      });
    }
    navigate(-1);
  };

  return (
    <Dialog open onOpenChange={(open) => !open && handleClose()}>
      <DialogContent
        className="flex h-[min(94dvh,900px)] w-[calc(100%-1rem)] max-w-6xl flex-col gap-0 overflow-hidden p-0 sm:rounded-xl"
      >
        <DialogDescription className="sr-only">
          Choose your character's kin, background, magic, and description.
        </DialogDescription>

        <nav
          aria-label="Character creation steps"
          className="shrink-0 border-b bg-muted/20 px-4 pb-3 pt-3 sm:px-8 sm:pt-4"
        >
          <div className="flex items-center justify-between gap-3">
            <span className="truncate text-xl sm:text-base">
              <span className="text-muted-foreground">{`Step ${currentStep + 1}: `}</span>
              <span className="font-semibold">{steps[currentStep].title}</span>
            </span>
          </div>
          <div
            role="progressbar"
            aria-label="Character creation progress"
            aria-valuemin={1}
            aria-valuemax={steps.length}
            aria-valuenow={currentStep + 1}
            className="mt-2 flex gap-1.5 sm:mt-3"
          >
            {steps.map((step, index) => (
              <span
                key={step.title}
                aria-hidden="true"
                className={`h-1 flex-1 rounded-full sm:h-1.5 ${index <= currentStep ? "bg-primary" : "bg-border"
                  }`}
              />
            ))}
          </div>
        </nav>

        <div
          ref={stepContentRef}
          className="min-h-0 flex-1 overflow-y-auto px-4 py-5 sm:px-16 sm:py-8"
        >
          <StepComponent />
        </div>

        <footer className="flex shrink-0 justify-between gap-3 border-t bg-background px-4 py-4 sm:px-8">
          {isFirstStep ? (
            <div />
          ) : (
            <Button onClick={handlePrevious} size="lg" variant="outline">
              <ChevronLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
          )}
          <Button onClick={handleNext} size="lg">
            {isLastStep ? "Finish" : "Next"}
            {!isLastStep && <ChevronRight className="ml-2 h-4 w-4" />}
          </Button>
        </footer>
      </DialogContent>
    </Dialog>
  );
};
