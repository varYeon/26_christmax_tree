type objetProps = {
  srcName: string;
  altName: string;
  sizeClassName: string;
  positionClassName: string;
};

export default function Objet({
  srcName,
  altName,
  sizeClassName,
  positionClassName,
}: objetProps) {
  return (
    <img
      src={srcName}
      alt={altName}
      className={`${sizeClassName} absolute ${positionClassName} cursor-pointer`}
    />
  );
}
