"use client";

import { cn } from "@/lib/utils";
import { animate } from "framer-motion";
import { useRef } from "react";
import { useDeath } from "../context/death-context";

interface DeathSquareProps {
  idx: number;
  onTileClick: (idx: number, squareElement: HTMLElement) => void;
  isDisabled: boolean;
  isActive: boolean;
  deathTileIdx: number;
}

function DeathSquare({ idx, onTileClick, isDisabled, isActive, deathTileIdx }: DeathSquareProps) {
  const { isPlaying } = useDeath();
  const isDeathTile = deathTileIdx === idx;
  const tileRef = useRef<HTMLButtonElement>(null);

  const revealTile = (idx: number) => {
    if (tileRef.current) {
      animate(0, 1, {
        duration: 0.5,
        ease: "easeInOut",
        onUpdate: (progress) => {
          const shakeAmount = Math.sin(progress * Math.PI * 6) * 2;
          tileRef.current!.style.transform = `translateX(${shakeAmount}px)`;
        },
        onComplete: () => {
          tileRef.current!.style.transform = "translateX(0px)";
          onTileClick(idx, tileRef.current!);
        }
      });
    }
  }

  return (
    <button
      ref={tileRef}
      className={cn([
        "w-[12%] hover:cursor-pointer bg-gray-800 disabled:cursor-not-allowed aspect-square rounded-lg", isActive && "bg-lime-400",
        isActive && !isDeathTile && "bg-lime-400",
        isDeathTile && "bg-red-500",
        (!isActive && !isDeathTile) && "hover:bg-gray-700"
      ])}
      onClick={() => {
        if (isPlaying) {
          revealTile(idx)
        }
      }}
      disabled={isDisabled}
    >
    </button>
  );
}

export default DeathSquare;
