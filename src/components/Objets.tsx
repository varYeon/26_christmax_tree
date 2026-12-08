import starLight from "../assets/images/starLight.png";
import wreathOne from "../assets/images/wreathOne.png";
import longRibbon from "../assets/images/ribbon.png";
import shortRibbon from "../assets/images/shortRibbon.png";
import Objet from "./Objet";

export default function Objets() {
  return (
    <>
      <Objet
        srcName={starLight}
        altName="christmas-main-star"
        sizeClassName="w-30 h-30"
        positionClassName="top-[10%] left-[30%]"
      />
      <Objet
        srcName={wreathOne}
        altName="christmas-wreath"
        sizeClassName="w-30 h-35"
        positionClassName="top-[10%] right-[27%]"
      />
      <Objet
        srcName={longRibbon}
        altName="christmas-long-ribbon"
        sizeClassName="w-30 h-32"
        positionClassName="top-[25%] right-[23%]"
      />
      <Objet
        srcName={shortRibbon}
        altName="christmas-short-ribbon"
        sizeClassName="w-25 h-27"
        positionClassName="top-[40%] right-[18%]"
      />
    </>
  );
}
