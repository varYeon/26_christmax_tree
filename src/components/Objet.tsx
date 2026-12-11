import { useRef, useState, type PointerEvent } from "react";
import type { objetProps, Position } from "../types";

export default function Objet({
  srcName,
  altName,
  sizeClassName,
  initialPosition,
  onClick,
  dragDisabled,
}: objetProps) {
  const [position, setPosition] = useState<Position>(initialPosition);
  const grabRef = useRef<Position | null>(null);

  const style = {
    left: `${position.x * 100}%`,
    top: `${position.y * 100}%`,
  };

  const handlerPointerDown = (e: PointerEvent<HTMLImageElement>) => {
    if (dragDisabled) return;
    if (e.button !== 0 || grabRef.current) return;

    const img = e.currentTarget;
    const ornamentRect = e.currentTarget.getBoundingClientRect();

    grabRef.current = {
      x: e.clientX - ornamentRect.left,
      y: e.clientY - ornamentRect.top,
    };

    img.setPointerCapture(e.pointerId);
  };

  const handlerPointerMove = (e: PointerEvent<HTMLImageElement>) => {
    if (dragDisabled) return;

    const grab = grabRef.current;
    const img = e.currentTarget;

    if (!grab || !img.hasPointerCapture(e.pointerId)) return;

    const main = img.parentElement;
    if (!main) return;

    const mainRect = main.getBoundingClientRect();
    if (!mainRect.width || !mainRect.height) return;

    const newLeftPx = e.clientX - mainRect.left - grab.x;
    const newTopPx = e.clientY - mainRect.top - grab.y;

    setPosition({
      x: newLeftPx / mainRect.width,
      y: newTopPx / mainRect.height,
    });
  };

  const handlerLostPointerCapture = () => {
    grabRef.current = null;
  };

  return (
    <img
      src={srcName}
      alt={altName}
      draggable={false}
      className={`${sizeClassName} absolute ${
        dragDisabled ? "cursor-default" : "cursor-pointer"
      }`}
      style={style}
      onPointerDown={handlerPointerDown}
      onPointerMove={handlerPointerMove}
      onLostPointerCapture={handlerLostPointerCapture}
      onClick={dragDisabled ? undefined : onClick}
    />
  );
}
