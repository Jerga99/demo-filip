"use client";

import { useState } from "react";
import { DeathContext, DeathRow } from "./death-context";

export function DeathProvider({ children }: { children: React.ReactNode }) {
  const [activeRow, setActiveRow] = useState(-1);
  const [deathRows, setDeathRows] = useState<DeathRow[]>([]);
  const [isPlayed, setIsPlayed] = useState(false);


  return (
    <DeathContext.Provider
      value={{ activeRow, deathRows, setActiveRow, setDeathRows, isPlayed, setIsPlayed }}
    >
      {children}
    </DeathContext.Provider>
  );
}
