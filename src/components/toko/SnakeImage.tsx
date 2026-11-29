import Image from "next/image";

export function SnakeImage({ src, alt, sold, priority, sizes }: { src: string; alt: string; sold?: boolean; priority?: boolean; sizes?: string }) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes ?? "(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"}
      priority={priority}
      unoptimized={src.endsWith(".svg")}
      className={`object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] ${sold ? "grayscale" : ""}`}
    />
  );
}
