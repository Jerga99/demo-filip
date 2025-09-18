"use client";

import { useEffect, useRef } from "react";
import { GameResult, useDeath } from "../context/death-context";
import DeathRow from "./death-row";
import { cn } from "@/lib/utils";

const ROWS = [
  7, 6, 5, 4, 3, 4, 5, 6,
  7, 6, 5, 4, 3, 4, 5, 6,
  7, 6, 5, 4, 3, 4, 5, 6,
];

function DeathGame() {
  const { startGame, cashOut, isPlaying, activeRow, deathRows, result } = useDeath();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollToBottom();
  }, []);

  useEffect(() => {
    scrollActiveRowToCenter();
  }, [activeRow]);

  const handleStartGame = () => {
    startGame();
    scrollToBottom();
  };

  const handleCashOut = () => {
    cashOut();
  };

  const scrollToBottom = () => {
    const container = containerRef.current;
    if (container) {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: "smooth",
      });
    }
  };

  const scrollActiveRowToCenter = () => {
    const container = containerRef.current;
    const activeRowElement = container?.querySelector(`[data-row-index="${activeRow}"]`) as HTMLDivElement;

    if (!container || !activeRowElement) return;

    const containerHeight = container.clientHeight;
    const rowRect = activeRowElement.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();

    const scrollOffset = rowRect.top - containerRect.top - containerHeight / 2 + rowRect.height / 2;

    container.scrollTo({
      top: container.scrollTop + scrollOffset,
      behavior: "smooth",
    });
  };

  return (
    <div className="flex flex-col h-full gap-2 max-w-[600px] w-full">
      <div>
        {isPlaying ? "playing" : "not playing"} | Active Row: {activeRow} | Game Result: {result}
      </div>
      <div
        className="flex max-h-[60%] flex-col-reverse overflow-y-auto hide-scrollbar scroll-smooth flex-1 gap-3"
        ref={containerRef}
      >
        {ROWS.map((tileCount, index) => (
          <DeathRow
            key={index}
            index={index}
            activeRow={deathRows[index]}
            isDisabled={activeRow !== index}
            tileCount={tileCount}
          />
        ))}
      </div>
      <div
        className={cn([
          "game-controls h-40 bg-lime-500/10 border-lime-500/50 border-2 flex flex-col justify-center gap-4 rounded-2xl",
          result === GameResult.WIN && "bg-lime-500/20 border-green-500/10 border-2",
          result === GameResult.LOSE && "bg-red-500/20 border-red-500/10 border-2",
        ])}
      >
        <div className="flex justify-center">
          {result === GameResult.WIN && (
            <div className="bg-lime-500 p-4 text-black font-bold text-3xl rounded-4xl py-3 px-4">
              1.10x
            </div>
          )}
          {result === GameResult.LOSE && (
            <div className="bg-red-500 py-3 px-4 text-black rounded-4xl font-bold text-3xl">
              DEATH TILE!
            </div>
          )}
        </div>
        <div className="flex flex-row gap-4 justify-center items-center">
          {(result === GameResult.WIN || result === GameResult.LOSE) && (
            <button className="bg-lime-400 py-3 px-4 text-black rounded-lg" onClick={startGame}>
              Play Again
            </button>
          )}
          {(result === GameResult.WIN || result === GameResult.LOSE) && (
            <button className="bg-white p-4 rounded-md py-3 px-4 text-black">Exit Demo</button>
          )}
          {result === GameResult.NOT_PLAYED && !isPlaying && (
            <button
              className="bg-white p-4 rounded-lg text-black"
              onClick={handleStartGame}
            >
              START GAME
            </button>
          )}
          {isPlaying && result !== GameResult.LOSE && (
            <button
              className="bg-white p-4 rounded-lg text-black disabled:cursor-not-allowed disabled:opacity-50"
              disabled={activeRow <= 0}
              onClick={handleCashOut}
            >
              CASH OUT
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default DeathGame;
