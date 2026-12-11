export type PlayButtonProps = {
  isPlay: boolean;
  onClick: () => void;
};

export type ObjetsProps = {
  isPlay: boolean;
};

export type Position = { x: number; y: number };

export type objetProps = {
  srcName: string;
  altName: string;
  sizeClassName: string;
  initialPosition: Position;
  onClick?: () => void;
  dragDisabled?: boolean;
};
