"use client";
import { type DeathRow, GameResult, useDeath } from "../context/death-context";
import DeathSquare from "./death-square";

interface DeathRowProps {
  tileCount: number;
  isDisabled: boolean;
  activeRow: DeathRow;
}

function DeathRow({ tileCount, isDisabled, activeRow }: DeathRowProps) {
  const { isPlaying, deathRows, setDeathRows, setActiveRow, setIsPlaying, setResult } = useDeath();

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

  return (
    <div className="w-full max-h-26 bg-gray-900 rounded-lg flex-shrink-0 p-4">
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
