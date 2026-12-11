import { Pause, Play } from "lucide-react";
import type { PlayButtonProps } from "../types";

export default function PlayButton({ isPlay, onClick }: PlayButtonProps) {
  return (
    <button
      type="button"
      className="absolute top-[10%] right-[10%] cursor-pointer active:scale-110"
      onClick={onClick}
    >
      {isPlay ? (
        <Pause className="h-17 w-17 stroke-olive-600 fill-olive-600 drop-shadow-lg" />
      ) : (
        <Play className="h-17 w-17 stroke-olive-600 fill-olive-600 drop-shadow-lg" />
      )}
    </button>
  );
}
