import starLight from "../assets/images/starLight.png";
import wreathOne from "../assets/images/wreathOne.png";
import longRibbon from "../assets/images/ribbon.png";
import shortRibbon from "../assets/images/shortRibbon.png";
import blueOrnaments from "../assets/images/blueOrnaments.png";
import goldOrnaments from "../assets/images/goldOrnaments.png";
import redOrnaments from "../assets/images/redOrnaments.png";
import greenOrnaments from "../assets/images/greenOrnaments.png";
import whiteOrnaments from "../assets/images/whiteOrnaments.png";
import candyCane from "../assets/images/candyCane.png";
import gingleBells from "../assets/images/gingleBells.png";
import greenThing from "../assets/images/greenThing.png";
import redSnow from "../assets/images/redSnow.png";
import whiteSnow from "../assets/images/whiteSnow.png";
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
      <Objet
        srcName={redSnow}
        altName="christmas-red-snow"
        sizeClassName="w-15 h-18"
        initialPosition={{ x: 0.27, y: 0.4 }}
      />
      <Objet
        srcName={whiteSnow}
        altName="christmas-white-snow"
        sizeClassName="w-13 h-15"
        initialPosition={{ x: 0.28, y: 0.46 }}
      />
      <Objet
        srcName={blueOrnaments}
        altName="christmas-blue-ornaments"
        sizeClassName="w-11 h-11"
        initialPosition={{ x: 0.65, y: 0.25 }}
      />
      <Objet
        srcName={goldOrnaments}
        altName="christmas-gold-ornaments"
        sizeClassName="w-11 h-11"
        initialPosition={{ x: 0.68, y: 0.3 }}
      />
      <Objet
        srcName={redOrnaments}
        altName="christmas-red-ornaments"
        sizeClassName="w-12 h-12"
        initialPosition={{ x: 0.7, y: 0.25 }}
      />
      <Objet
        srcName={greenOrnaments}
        altName="christmas-green-ornaments"
        sizeClassName="w-12 h-12"
        initialPosition={{ x: 0.73, y: 0.3 }}
      />
      <Objet
        srcName={whiteOrnaments}
        altName="christmas-white-ornaments"
        sizeClassName="w-9 h-11"
        initialPosition={{ x: 0.71, y: 0.35 }}
      />
      <Objet
        srcName={candyCane}
        altName="christmas-candy-cane"
        sizeClassName="w-20 h-30"
        initialPosition={{ x: 0.7, y: 0.4 }}
      />
      <Objet
        srcName={gingleBells}
        altName="christmas-gingle-bells"
        sizeClassName="w-30 h-30"
        initialPosition={{ x: 0.75, y: 0.4 }}
      />
      <Objet
        srcName={greenThing}
        altName="christmas-green-thing"
        sizeClassName="w-30 h-30"
        initialPosition={{ x: 0.73, y: 0.48 }}
      />
    </>
  );
}
