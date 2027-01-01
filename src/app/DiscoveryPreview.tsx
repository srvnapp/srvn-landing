"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { homeCopy } from "@/i18n/home";
import styles from "./launch.module.css";

type DiscoveryCopy = typeof homeCopy.en.discovery;
type Playback = "still" | "playing" | "paused" | "finished";

const duration = 5500;

function progress(time: number, start: number, length: number) {
  const fraction = Math.max(0, Math.min(1, (time - start) / length));
  return 1 - (1 - fraction) ** 3;
}

export default function DiscoveryPreview({ copy }: { copy: DiscoveryCopy }) {
  const scene = useRef<HTMLDivElement>(null);
  const [playback, setPlayback] = useState<Playback>("still");
  const [time, setTime] = useState(duration);
  const elapsed = useRef(0);

  // The server-rendered and reduced-motion versions show the complete search and map.
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !motion.matches) {
          observer.disconnect();
          elapsed.current = 0;
          setTime(0);
          setPlayback("playing");
        }
      },
      { threshold: 0.35 },
    );
    function syncMotion() {
      observer.disconnect();
      if (motion.matches) {
        setPlayback("still");
        setTime(duration);
      } else if (scene.current) {
        observer.observe(scene.current);
      }
    }
    syncMotion();
    motion.addEventListener("change", syncMotion);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", syncMotion);
    };
  }, []);

  useEffect(() => {
    if (playback !== "playing") return;
    const start = performance.now() - elapsed.current;
    let frame: number;
    function tick(now: number) {
      elapsed.current = Math.min(duration, now - start);
      setTime(elapsed.current);
      if (elapsed.current < duration) frame = requestAnimationFrame(tick);
      else setPlayback("finished");
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playback]);

  function toggle() {
    if (playback === "playing") {
      setPlayback("paused");
    } else {
      if (playback !== "paused") {
        elapsed.current = 0;
        setTime(0);
      }
      setPlayback("playing");
    }
  }

  const length = Math.max(0, Math.floor((time - 150) / 65));
  const results = progress(time, 2350, 650);
  const map = progress(time, 3900, 670);
  const zoom = 1 + 0.15 * (1 - progress(time, 3900, 1500));

  return (
    <section id="find" className={`${styles.feature} ${styles.find}`}>
      <div className={styles.copy}>
        <div className={styles.label}>{copy.label}</div>
        <h2>{copy.heading}</h2>
        <p>{copy.description}</p>
        <button type="button" className={styles.play} disabled={playback === "still"} onClick={toggle}>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            stroke="currentColor"
            fill="none"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path
              d={
                playback === "playing"
                  ? "M8 5v14m8-14v14"
                  : playback === "paused"
                    ? "M6 4v16l13-8z"
                    : "M3 5v6h6M3 11a9 9 0 1 1 2 7"
              }
            />
          </svg>
          {playback === "playing" ? copy.pause : playback === "paused" ? copy.resume : copy.replay}
        </button>
      </div>
      <div ref={scene} className={styles.scene} role="img" aria-label={copy.preview}>
        <div
          className={`${styles.device} ${styles.back}`}
          style={{ opacity: 0.32 + 0.68 * results, translate: `0 ${(1 - results) * 1.6}vw` }}
        >
          <div className={styles.frame}>
            <Image src="/app-preview/sushi-results.webp" alt="" fill unoptimized />
            <div className={styles.mapView} style={{ opacity: map, transform: `scale(${zoom})` }}>
              <Image src="/app-preview/miku-map.webp" alt="" fill unoptimized />
              <svg aria-hidden="true" className={styles.restaurantPin} viewBox="0 0 30 30">
                <circle cx="15" cy="15" r="15" fill="#fa8b48" />
                <path
                  d="M7 6v6a4 4 0 0 0 8 0V6m-4 0v18"
                  fill="none"
                  stroke="black"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path d="M22 5c-3 1-5 5-5 11h3v8a1.25 1.25 0 0 0 2.5 0V5Z" fill="black" />
              </svg>
              <span className={styles.resultFacts}>
                <strong>
                  <span>★</span> {copy.rating}
                </strong>{" "}
                {copy.facts}
              </span>
            </div>
          </div>
        </div>
        <div className={`${styles.device} ${styles.front}`}>
          <div className={styles.frame}>
            <Image src="/app-preview/sushi-prompt.webp" alt="" fill unoptimized />
            <span className={styles.prompt} data-typing={length < copy.prompt.length}>
              {copy.prompt.slice(0, length)}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
