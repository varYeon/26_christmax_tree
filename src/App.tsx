import BareTree from "./components/BareTree";
import PlayButton from "./components/PlayButton";
import Objets from "./components/Objets";

export default function App() {
  // const [isOpen, setIsOpen] = useState(false);

  // const handlerAddObjet = () => {
  //   setIsOpen(true);
  // };

  return (
    <main className="relative">
      {/* TODO : 가로모드 */}
      <PlayButton />
      <BareTree />
      {/* <button className="btn btn-active btn-success absolute top-[18%] right-[10%] cursor-pointer active:scale-110">
        꾸미기
      </button>
      <button
        className="absolute top-[18%] right-[10%] cursor-pointer active:scale-110"
        onClick={handlerAddObjet}
      >
        꾸미기
      </button> */}
      <Objets />
    </main>
  );
}
