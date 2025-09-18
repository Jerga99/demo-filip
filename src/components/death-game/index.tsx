"use client";

import { useEffect, useRef } from "react";
import { useDeath } from "../context/death-context";
import DeathRow from "./death-row";

const ROWS = [
  7, 6, 5, 4, 3, 4, 5, 6,
  7, 6, 5, 4, 3, 4, 5, 6,
  7, 6, 5, 4, 3, 4, 5, 6,
];

function DeathGame() {
  const { isPlayed, setIsPlayed, setActiveRow, activeRow, deathRows } = useDeath();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollToBottom();
  }, [deathRows]);

  const startGame = () => {
    setIsPlayed(true);
    setActiveRow(0);
  }

  const scrollToBottom = () => {
    const container = containerRef.current;

    if (container) {
      container.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <div className="flex flex-col h-full gap-2 max-w-[600px] w-full">
      <div>
        {isPlayed ? "playing" : "not playing"}
        Active Row: {activeRow}
      </div>
      <div className="flex max-h-[60%] flex-col-reverse overflow-y-auto flex-1 gap-3" ref={containerRef}>
        {ROWS.map((tileCount, index) => (
          <DeathRow
            key={index}
            activeRow={deathRows[index]}
            isDisabled={activeRow !== index}
            tileCount={tileCount}
          />
        ))}
      </div>
      <div className="game-controls h-40 bg-green-500" >
        <div className="flex flex-row gap-4 justify-center items-center h-full">
          <button className="bg-green-700 p-4 text-white">Reset Game</button>
          <button
            className="bg-white p-4 rounded-2xl text-black"
            onClick={startGame}
          >
            Start Game
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeathGame;
