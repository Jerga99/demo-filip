"use client";
import { createContext, SetStateAction, useContext, Dispatch } from "react";

export interface DeathRow {
  idx: number;
  selectedTile: number;
  deathTile: number;
}

export enum GameResult {
  WIN = "win",
  LOSE = "lose",
  NOT_PLAYED = "not_played",
}

export interface DeathContext {
  result: GameResult;
  activeRow: number;
  deathRows: DeathRow[];
  isPlaying: boolean;
  setActiveRow: Dispatch<SetStateAction<number>>;
  setDeathRows: Dispatch<SetStateAction<DeathRow[]>>;
  setIsPlaying: Dispatch<SetStateAction<boolean>>;
  setResult: Dispatch<SetStateAction<GameResult>>;
  startGame: () => void;
  cashOut: () => void;
}


export const DeathContext = createContext<DeathContext>({
  result: GameResult.NOT_PLAYED,
  activeRow: -1,
  deathRows: [],
  isPlaying: false,
  setActiveRow: () => {},
  setDeathRows: () => {},
  setIsPlaying: () => {},
  setResult: () => {},
  startGame: () => {},
  cashOut: () => {},
});

export const DeathProvider = DeathContext.Provider;

export const useDeath = () => {
  return useContext(DeathContext);
};
