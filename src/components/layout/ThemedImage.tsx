import Image, { type ImageProps } from "next/image";

/** Artwork with a red version saved as `name-red.webp`. Only the one for the current colour is shown; red is the default, so only red is preloaded. */
export function ThemedImage({ className = "", src, alt, preload, ...rest }: ImageProps & { src: string }) {
  return (
    <>
      <Image {...rest} src={src} alt={alt} className={`${className} for-blue`} />
      <Image {...rest} src={src.replace(".webp", "-red.webp")} alt={alt} preload={preload} className={`${className} for-red`} />
    </>
  );
}
