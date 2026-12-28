/** An svg logo that swaps to its `-dark` file when the visitor's system uses a dark theme. */
export function ThemedLogo({
  name,
  alt,
  width,
  height,
  className,
}: {
  name: string;
  alt: string;
  width: number;
  height: number;
  className: string;
}) {
  return (
    <picture>
      <source srcSet={`/images/${name}-dark.svg`} media="(prefers-color-scheme: dark)" />
      <img src={`/images/${name}.svg`} alt={alt} width={width} height={height} className={className} />
    </picture>
  );
}
