"use client";

import { useRef, useState } from "react";
import { site } from "@/data/site";
import styles from "./MotionSection.module.css";

/**
 * Screen 10.
 *
 * Silent, looping, no native controls. Autoplay is only ever attempted
 * muted — the one condition under which browsers permit it — and sound stays
 * off until asked for. With no file present the section still holds its
 * place as a dark field, so the page rhythm is already final.
 */
export default function MotionSection() {
  const { src, poster, meta, caption } = site.motion;
  const video = useRef<HTMLVideoElement>(null);
  const [sound, setSound] = useState(false);

  const toggleSound = () => {
    const element = video.current;
    if (!element) return;
    const next = !sound;
    element.muted = !next;
    if (next) void element.play().catch(() => undefined);
    setSound(next);
  };

  return (
    <section className={`rafTone ${styles.section}`} data-tone="dark" data-tone-watch aria-label="motion">
      {src ? (
        <video
          ref={video}
          className={styles.video}
          src={src}
          poster={poster ?? undefined}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          data-cursor="play"
        />
      ) : (
        <div className={styles.placeholder} data-cursor="play" aria-hidden="true" />
      )}

      <div className={`rafMeta rafMetaWide ${styles.meta}`}>
        {meta.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </div>

      <div className={styles.controls}>
        <span className={`rafMeta rafMetaWide ${styles.caption}`}>{caption}</span>
        {src ? (
          <button type="button" onClick={toggleSound} className={`rafMeta rafMetaWide ${styles.sound}`} aria-pressed={sound}>
            {sound ? "sound −" : "sound +"}
          </button>
        ) : null}
      </div>
    </section>
  );
}
