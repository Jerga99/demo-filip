
import DeathGame from "@/components/death-game";

export default function Home() {
  return (
    <div className="w-[1024px] mx-auto pt-10 text-white h-full">
      <div className="flex justify-center h-[80%] ">
        <DeathGame />
      </div>
    </div>
  );
}
