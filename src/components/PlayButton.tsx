import { Play } from "lucide-react";

export default function PlayButton() {
  return (
    <button
      type="button"
      className="absolute top-[10%] right-[10%] cursor-pointer active:scale-110"
    >
      <Play className="h-17 w-17 stroke-olive-600 fill-olive-600 drop-shadow-lg" />
    </button>
  );
}
