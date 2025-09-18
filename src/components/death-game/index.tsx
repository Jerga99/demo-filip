"use client";

import { useDeath } from "../context/death-context";
import DeathRow from "./death-row";

const ROWS = [
  7, 6, 5, 4, 3, 4, 5, 6,
];

function DeathGame() {
  const { isPlayed, setIsPlayed, setActiveRow, activeRow, deathRows } = useDeath();

  const startGame = () => {
    setIsPlayed(true);
    setActiveRow(0);
  }

  return (
    <div className="flex flex-col gap-2">
      <div>
        {isPlayed ? "playing" : "not playing"}
        Active Row: {activeRow}
      </div>
      <div className="flex flex-col-reverse">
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
