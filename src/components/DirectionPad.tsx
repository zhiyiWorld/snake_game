import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp } from "lucide-react";

import { ControlButton } from "@/components/ControlButton";
import type { Direction } from "@/utils/snake";

interface DirectionPadProps {
  onMove: (direction: Direction) => void;
}

export function DirectionPad({ onMove }: DirectionPadProps) {
  return (
    <div className="grid max-w-[220px] grid-cols-3 gap-2 sm:max-w-[180px]">
      <div />
      <ControlButton className="flex min-h-14 items-center justify-center p-3 sm:min-h-12" onClick={() => onMove("up")}>
        <ArrowUp className="h-5 w-5" />
      </ControlButton>
      <div />
      <ControlButton className="flex min-h-14 items-center justify-center p-3 sm:min-h-12" onClick={() => onMove("left")}>
        <ArrowLeft className="h-5 w-5" />
      </ControlButton>
      <ControlButton className="flex min-h-14 items-center justify-center p-3 sm:min-h-12" onClick={() => onMove("down")}>
        <ArrowDown className="h-5 w-5" />
      </ControlButton>
      <ControlButton className="flex min-h-14 items-center justify-center p-3 sm:min-h-12" onClick={() => onMove("right")}>
        <ArrowRight className="h-5 w-5" />
      </ControlButton>
    </div>
  );
}
