"use client";

import { cn } from "@/lib/utils";

interface DeathSquareProps {
  idx: number;
  onTileClick: (idx: number) => void;
  isDisabled: boolean;
  isActive: boolean;
  deathTileIdx: number;
}

function DeathSquare({idx, onTileClick, isDisabled, isActive, deathTileIdx}: DeathSquareProps) {

  const isDeathTile = deathTileIdx === idx;

  return (
    <button
      className={cn([
        "h-[80%] w-16 bg-gray-500 disabled:cursor-not-allowed aspect-square", isActive && "bg-green-500",
        isActive && !isDeathTile && "bg-green-500",
        isDeathTile && "bg-red-500"
      ])}
      onClick={() => onTileClick(idx)}
      disabled={isDisabled}
    >
    </button>
  );
}

export default DeathSquare;
