import starLight from "../assets/images/objets/starLight.png";
import wreathOne from "../assets/images/objets/wreathOne.png";
import longRibbon from "../assets/images/objets/ribbon.png";
import shortRibbon from "../assets/images/objets/shortRibbon.png";
import blueOrnaments from "../assets/images/objets/blueOrnaments.png";
import goldOrnaments from "../assets/images/objets/goldOrnaments.png";
import redOrnaments from "../assets/images/objets/redOrnaments.png";
import greenOrnaments from "../assets/images/objets/greenOrnaments.png";
import whiteOrnaments from "../assets/images/objets/whiteOrnaments.png";
import candyCane from "../assets/images/objets/candyCane.png";
import gingleBells from "../assets/images/objets/gingleBells.png";
import greenThing from "../assets/images/objets/greenThing.png";
import redSnow from "../assets/images/objets/redSnow.png";
import whiteSnow from "../assets/images/objets/whiteSnow.png";
import treeLightOff from "../assets/images/lights/tree_lights_off.png";
import treeLightOdd from "../assets/images/lights/tree_lights_odd.png";
import treeLightEven from "../assets/images/lights/tree_lights_even.png";
import Objet from "./Objet";
import { useEffect, useState } from "react";
import type { ObjetsProps } from "../types";

export default function Objets({ isPlay }: ObjetsProps) {
  const [isLightExpanded, setIsLightExpanded] = useState(false);
  const [frame, setFrame] = useState<"odd" | "even">("odd");

  useEffect(() => {
    if (!isPlay) return;

    const timer = window.setInterval(() => {
      setFrame((prev) => (prev === "odd" ? "even" : "odd"));
    }, 600);

    return () => window.clearInterval(timer);
  }, [isPlay]);

  const lightSrc = !isPlay
    ? treeLightOff
    : frame === "odd"
      ? treeLightOdd
      : treeLightEven;

  return (
    <>
      {/* 조명 부분 */}
      <Objet
        srcName={lightSrc}
        altName="christmas-tree-light-on"
        sizeClassName={`w-[697px] h-[1024px] [clip-path:polygon(34%_10%,60%_10%,100%_96%,7%_96%)]
        ${isLightExpanded ? "scale-100" : "scale-30"}`}
        initialPosition={{ x: 0.55, y: 0.23 }}
        onClick={() => setIsLightExpanded(true)}
        dragDisabled={isPlay}
      />
      {/* 장식 부분 */}
      <Objet
        srcName={starLight}
        altName="christmas-main-star"
        sizeClassName="w-30 h-30"
        initialPosition={{ x: 0.33, y: 0.1 }}
        dragDisabled={isPlay}
      />
      <Objet
        srcName={wreathOne}
        altName="christmas-wreath"
        sizeClassName="w-30 h-35"
        initialPosition={{ x: 0.63, y: 0.1 }}
        dragDisabled={isPlay}
      />
      <Objet
        srcName={longRibbon}
        altName="christmas-long-ribbon"
        sizeClassName="w-30 h-32"
        initialPosition={{ x: 0.23, y: 0.25 }}
        dragDisabled={isPlay}
      />
      <Objet
        srcName={shortRibbon}
        altName="christmas-short-ribbon"
        sizeClassName="w-25 h-27"
        initialPosition={{ x: 0.18, y: 0.4 }}
        dragDisabled={isPlay}
      />
      <Objet
        srcName={redSnow}
        altName="christmas-red-snow"
        sizeClassName="w-15 h-18"
        initialPosition={{ x: 0.27, y: 0.4 }}
        dragDisabled={isPlay}
      />
      <Objet
        srcName={whiteSnow}
        altName="christmas-white-snow"
        sizeClassName="w-13 h-15"
        initialPosition={{ x: 0.28, y: 0.46 }}
        dragDisabled={isPlay}
      />
      <Objet
        srcName={blueOrnaments}
        altName="christmas-blue-ornaments"
        sizeClassName="w-11 h-11"
        initialPosition={{ x: 0.65, y: 0.25 }}
        dragDisabled={isPlay}
      />
      <Objet
        srcName={goldOrnaments}
        altName="christmas-gold-ornaments"
        sizeClassName="w-11 h-11"
        initialPosition={{ x: 0.68, y: 0.3 }}
        dragDisabled={isPlay}
      />
      <Objet
        srcName={redOrnaments}
        altName="christmas-red-ornaments"
        sizeClassName="w-12 h-12"
        initialPosition={{ x: 0.7, y: 0.25 }}
        dragDisabled={isPlay}
      />
      <Objet
        srcName={greenOrnaments}
        altName="christmas-green-ornaments"
        sizeClassName="w-12 h-12"
        initialPosition={{ x: 0.73, y: 0.3 }}
        dragDisabled={isPlay}
      />
      <Objet
        srcName={whiteOrnaments}
        altName="christmas-white-ornaments"
        sizeClassName="w-9 h-11"
        initialPosition={{ x: 0.71, y: 0.35 }}
        dragDisabled={isPlay}
      />
      <Objet
        srcName={candyCane}
        altName="christmas-candy-cane"
        sizeClassName="w-20 h-30"
        initialPosition={{ x: 0.7, y: 0.4 }}
        dragDisabled={isPlay}
      />
      <Objet
        srcName={gingleBells}
        altName="christmas-gingle-bells"
        sizeClassName="w-30 h-30"
        initialPosition={{ x: 0.75, y: 0.4 }}
        dragDisabled={isPlay}
      />
      <Objet
        srcName={greenThing}
        altName="christmas-green-thing"
        sizeClassName="w-30 h-30"
        initialPosition={{ x: 0.73, y: 0.48 }}
        dragDisabled={isPlay}
      />
    </>
  );
}
