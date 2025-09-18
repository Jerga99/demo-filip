"use client";
import { createContext, SetStateAction, useContext, Dispatch } from "react";

export interface DeathRow {
  idx: number;
  selectedTile: number;
  deathTile: number;
}

export interface DeathContext {
  activeRow: number;
  deathRows: DeathRow[];
  isPlayed: boolean;
  setActiveRow: Dispatch<SetStateAction<number>>;
  setDeathRows: (deathRows: DeathRow[]) => void;
  setIsPlayed: (played: boolean) => void;
}


export const DeathContext = createContext<DeathContext>({
  activeRow: -1,
  deathRows: [],
  isPlayed: false,
  setActiveRow: () => {},
  setDeathRows: (_deathRows: DeathRow[]) => {},
  setIsPlayed: (_played: boolean) => {},
});

export const DeathProvider = DeathContext.Provider;

export const useDeath = () => {
  return useContext(DeathContext);
};
