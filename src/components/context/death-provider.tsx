"use client";

import { useState } from "react";
import { DeathContext, DeathRow, GameResult } from "./death-context";

export function DeathProvider({ children }: { children: React.ReactNode }) {
  const [activeRow, setActiveRow] = useState(-1);
  const [deathRows, setDeathRows] = useState<DeathRow[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [result, setResult] = useState(GameResult.NOT_PLAYED);

  return (
    <DeathContext.Provider
      value={{
        activeRow,
        deathRows,
        isPlaying,
        result,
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
