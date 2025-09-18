
import DeathGame from "@/components/death-game";

export default function Home() {
  return (
    <div className="max-w-[1024px] mx-auto pt-10 text-white h-full">
      <div className="flex justify-center h-full">
        <DeathGame />
      </div>
    </div>
  );
}
