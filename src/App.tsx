import BareTree from "./components/BareTree";
import PlayButton from "./components/PlayButton";
import Objets from "./components/Objets";
import { useState } from "react";

export default function App() {
  const [isPlay, setIsPlay] = useState<boolean>(false);

  return (
    <main
      className={`relative min-h-screen ${
        isPlay ? "bg-(--bg-dark)" : "bg-(--bg-light)"
      }`}
    >
      {/* TODO : 가로모드 */}
      <PlayButton isPlay={isPlay} onClick={() => setIsPlay(!isPlay)} />
      <BareTree />
      <Objets isPlay={isPlay} />
    </main>
  );
}
