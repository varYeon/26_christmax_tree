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
        initialPosition={{ x: 0.33, y: 0.1 }}
      />
      <Objet
        srcName={wreathOne}
        altName="christmas-wreath"
        sizeClassName="w-30 h-35"
        initialPosition={{ x: 0.63, y: 0.1 }}
      />
      <Objet
        srcName={longRibbon}
        altName="christmas-long-ribbon"
        sizeClassName="w-30 h-32"
        initialPosition={{ x: 0.23, y: 0.25 }}
      />
      <Objet
        srcName={shortRibbon}
        altName="christmas-short-ribbon"
        sizeClassName="w-25 h-27"
        initialPosition={{ x: 0.18, y: 0.4 }}
      />
    </>
  );
}
