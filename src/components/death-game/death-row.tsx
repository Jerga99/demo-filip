"use client";
import { type DeathRow, GameResult, useDeath } from "../context/death-context";
import DeathSquare from "./death-square";
import { cn } from "@/lib/utils";

interface DeathRowProps {
  tileCount: number;
  isDisabled: boolean;
  index: number;
  activeRow: DeathRow;
}

function DeathRow({ tileCount, isDisabled, index, activeRow }: DeathRowProps) {
  const { isPlaying, deathRows, result, setDeathRows, setActiveRow, setIsPlaying, activeRow: activeRowIdx, setResult } = useDeath();

  function onTileClick(idx: number) {
    const deathTile = Math.floor(Math.random() * tileCount);

    if (idx === deathTile && isPlaying) {
      setDeathRows([...deathRows, { idx, selectedTile: deathTile, deathTile }]);
      setIsPlaying(false);
      setResult(GameResult.LOSE);
    }
    else {
      setDeathRows([...deathRows, { idx, selectedTile: deathTile, deathTile }]);
      setActiveRow((prevAr: number) => prevAr + 1);
    }
  }

  const activeIdx = result === GameResult.WIN ? activeRowIdx - 1 : activeRowIdx;
  const isActive = activeIdx === index;

  return (
    <div className={cn([
      "w-full max-h-26 bg-gray-900 rounded-lg flex-shrink-0 p-4",
      isActive && "border-2 border-lime-500",
      (isActive &&result === GameResult.LOSE) && "border-2 border-red-500"
      ])}>
      <div className="flex h-full gap-2 justify-center items-center">
        { Array.from({ length: tileCount }).map((_, index) => (
          <DeathSquare
            key={index}
            idx={index}
            deathTileIdx={activeRow?.deathTile}
            isActive={activeRow?.idx === index}
            isDisabled={isDisabled}
            onTileClick={onTileClick}
          />
        )) }
      </div>
    </div>
  );
}

export default DeathRow;
