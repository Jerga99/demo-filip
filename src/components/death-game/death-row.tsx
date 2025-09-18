"use client";
import { animate } from "framer-motion";
import { type DeathRow, GameResult, useDeath } from "../context/death-context";
import DeathSquare from "./death-square";
import { cn } from "@/lib/utils";

interface DeathRowProps {
  tileCount: number;
  isDisabled: boolean;
  index: number;
  activeRow: DeathRow;
}

function DeathRow({ tileCount, isDisabled, index, activeRow }: DeathRowProps) {
  const { isPlaying, deathRows, result, setDeathRows, setActiveRow, setIsPlaying, activeRow: activeRowIdx, setResult } = useDeath();

  function onTileClick(idx: number, squareElement: HTMLElement) {
    const deathTile = Math.floor(Math.random() * tileCount);

    if (idx === deathTile && isPlaying) {
      setDeathRows([...deathRows, { idx, selectedTile: deathTile, deathTile }]);
      setIsPlaying(false);
      setResult(GameResult.LOSE);
      triggerDeathAnimation(squareElement);
    }
    else {
      setDeathRows([...deathRows, { idx, selectedTile: deathTile, deathTile }]);
      setActiveRow((prevAr: number) => prevAr + 1);
    }
  }

  const triggerDeathAnimation = (squareElement: HTMLElement) => {
    if (squareElement) {
      const rect = squareElement.getBoundingClientRect();
      const startRadius = rect.width / 2;
      const endRadius = Math.max(window.innerWidth, window.innerHeight) * 1.5; // Ensure it covers the screen

      const overlay = document.createElement('div');
      overlay.className = 'death-overlay';
      overlay.style.cssText = `
        position: fixed;
        left: ${rect.left + rect.width / 2}px;
        top: ${rect.top + rect.height / 2}px;
        width: ${startRadius * 2}px;
        height: ${startRadius * 2}px;
        background-color: #ef4444;
        border-radius: 50%;
        opacity: 0.5;
        z-index: 9999;
        transform: translate(-50%, -50%);
        pointer-events: none;
      `;

      document.body.appendChild(overlay);

      animate(startRadius, endRadius, {
        duration: 1,
        ease: "easeOut",
        onUpdate: (radius) => {
          const diameter = radius * 2;
          overlay.style.width = `${diameter}px`;
          overlay.style.height = `${diameter}px`;

          const progress = (radius - startRadius) / (endRadius - startRadius);
          overlay.style.opacity = `${0.5 * (1 - progress)}`;

        },
        onComplete: () => {
          document.body.removeChild(overlay);
        }
      });
    }
  };

  const activeIdx = result === GameResult.WIN ? activeRowIdx - 1 : activeRowIdx;
  const isActive = activeIdx === index;

  return (
    <>
      <div
      data-row-index={index}
      className={cn([
        "w-full max-h-26 bg-gray-900 rounded-lg flex-shrink-0 p-4",
        isActive && "border-2 border-lime-500",
        (isActive && result === GameResult.LOSE) && "border-2 border-red-500"
      ])}>
        <div className="flex h-full gap-2 justify-center items-center">
          {Array.from({ length: tileCount }).map((_, index) => (
            <DeathSquare
              key={index}
              idx={index}
              deathTileIdx={activeRow?.deathTile}
              isActive={activeRow?.idx === index}
              isDisabled={isDisabled}
              onTileClick={onTileClick}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default DeathRow;
