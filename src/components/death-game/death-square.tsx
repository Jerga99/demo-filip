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
        "w-[12%] bg-gray-800 disabled:cursor-not-allowed aspect-square rounded-lg", isActive && "bg-lime-400",
        isActive && !isDeathTile && "bg-lime-400",
        isDeathTile && "bg-red-500"
      ])}
      onClick={() => onTileClick(idx)}
      disabled={isDisabled}
    >
    </button>
  );
}

export default DeathSquare;
