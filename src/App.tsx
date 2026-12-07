import { Play } from "lucide-react";
import mainTree from "./assets/images/tree.png";

export default function App() {
  return (
    <main className="relative">
      {/* TODO : 가로모드 */}
      <div className="flex min-h-screen justify-center items-center">
        {/* TODO : 이미지 드래그 없애기 */}
        <img src={mainTree} alt="main-tree" />
      </div>
      <button
        type="button"
        className="absolute top-[10%] right-[10%] cursor-pointer active:scale-110"
      >
        <Play className="h-17 w-17 stroke-olive-600 fill-olive-600 drop-shadow-lg" />
      </button>
    </main>
  );
}
