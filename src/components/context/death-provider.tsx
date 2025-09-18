"use client";

import { useState } from "react";
import { DeathContext, DeathRow, GameResult } from "./death-context";

export function DeathProvider({ children }: { children: React.ReactNode }) {
  const [activeRow, setActiveRow] = useState(-1);
  const [deathRows, setDeathRows] = useState<DeathRow[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [result, setResult] = useState(GameResult.NOT_PLAYED);

  const startGame = () => {
    setIsPlaying(true);
    setActiveRow(0);
    setResult(GameResult.NOT_PLAYED);
    setDeathRows([]);
  }

  const cashOut = () => {
    setIsPlaying(false);
    setResult(GameResult.WIN);
  }

  return (
    <DeathContext.Provider
      value={{
        activeRow,
        deathRows,
        isPlaying,
        result,
        startGame,
        cashOut,
        setActiveRow,
        setDeathRows,
        setIsPlaying,
        setResult,
      }}
    >
      {children}
    </DeathContext.Provider>
  );
}
