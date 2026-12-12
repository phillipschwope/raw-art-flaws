import Image from "next/image";
import { ASPECT, surfaceFor } from "@/lib/placeholder";
import styles from "./Media.module.css";

export interface MediaProps {
  /** Stable seed. Use the archive id or object image seed. */
  seed: string;
  /** Path under /public. When absent a procedural material surface is drawn. */
  src?: string;
  /**
   * Intrinsic pixel size of `src`. When both are given the frame takes the
   * picture's own ratio, which is what keeps real photography uncropped and
   * undistorted — `orientation` and `ratio` are then only layout hints.
   */
  width?: number;
  height?: number;
  alt?: string;
  orientation?: "portrait" | "landscape" | "square";
  /** Nominal ratio for placeholders, e.g. "16 / 9". Ignored once a real
   *  image supplies its own dimensions. */
  ratio?: string;
  /** Required so the browser never downloads a 2560px file for a thumbnail. */
  sizes: string;
  priority?: boolean;
  /** 75 is Next's default; raise it for large product photography. */
  quality?: number;
  /**
   * Trims this percentage off each edge — for a scan or export that carries a
   * hairline border. Kept tiny by intent; it is a repair, not a zoom.
   */
  crop?: number;
  /** Clip-reveal on first entry. Off for images that are already in view. */
  reveal?: boolean;
  revealDelay?: number;
  /** Slow scale-up while the pointer rests on the frame. */
  hoverScale?: boolean;
  className?: string;
  /** Fills the parent instead of imposing its own aspect ratio. */
  fill?: boolean;
}

/**
 * The single image primitive.
 *
 * Every picture on the site goes through here, so optimisation, sizing, lazy
 * loading, aspect ratio and reveal behaviour are solved in exactly one place.
 */
export default function Media({
  seed,
  src,
  width,
  height,
  alt,
  orientation = "portrait",
  ratio,
  sizes,
  priority = false,
  quality,
  crop,
  reveal = true,
  revealDelay = 0,
  hoverScale = false,
  className,
  fill = false,
}: MediaProps) {
  const surface = surfaceFor(seed);

  // A real photograph always keeps its own proportions.
  const intrinsic = src && width && height ? `${width} / ${height}` : undefined;
  const aspectRatio = intrinsic ?? ratio ?? ASPECT[orientation];

  return (
    <div
      className={[styles.media, fill ? styles.isFill : "", className].filter(Boolean).join(" ")}
      style={fill ? undefined : ({ aspectRatio } as React.CSSProperties)}
      data-hover-scale={hoverScale || undefined}
    >
      <div
        className={styles.frame}
        data-reveal={reveal ? "image" : undefined}
        data-crop={crop ? "" : undefined}
        style={
          {
            ...(revealDelay ? { "--reveal-delay": `${revealDelay}ms` } : {}),
            ...(crop ? { "--media-crop": crop } : {}),
          } as React.CSSProperties
        }
      >
        {src ? (
          <Image
            src={src}
            alt={alt ?? ""}
            fill
            sizes={sizes}
            priority={priority}
            quality={quality}
            className={styles.image}
            draggable={false}
          />
        ) : (
          <div
            className={styles.surface}
            data-variant={surface.variant}
            data-material={surface.material}
            style={surface.style}
            {...(alt ? { role: "img", "aria-label": alt } : { "aria-hidden": true })}
          />
        )}
      </div>
    </div>
  );
}
