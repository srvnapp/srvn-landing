"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./launch.module.css";

export default function DiscoveryPreview({ prompt, alt }: { prompt: string; alt: string }) {
  const [loaded, setLoaded] = useState(false);
  const [length, setLength] = useState(prompt.length);

  useEffect(() => {
    if (!loaded) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number;
    function play() {
      window.clearInterval(timer);
      if (motion.matches) {
        setLength(prompt.length);
        return;
      }
      let position = 0;
      setLength(position);
      timer = window.setInterval(() => {
        setLength(++position);
        if (position >= prompt.length) window.clearInterval(timer);
      }, 75);
    }
    play();
    motion.addEventListener("change", play);
    return () => {
      window.clearInterval(timer);
      motion.removeEventListener("change", play);
    };
  }, [loaded, prompt]);

  return (
    <div className={styles.studio}>
      <div className={styles.artwork}>
        <Image src="/app-preview/studio.webp" alt={alt} width={1536} height={1024}
          preload unoptimized />
        <div className={styles.result}>
          <Image src="/app-preview/miku-map.webp" alt="" fill unoptimized loading="eager" />
          <svg aria-hidden="true" className={styles.restaurantPin} viewBox="0 0 30 30">
            <circle cx="15" cy="15" r="15" fill="#fa8b48" />
            <path d="M7 6v6a4 4 0 0 0 8 0V6m-4 0v18" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" />
            <path d="M22 5c-3 1-5 5-5 11h3v8a1.25 1.25 0 0 0 2.5 0V5Z" fill="black" />
          </svg>
          <span aria-hidden="true" className={styles.resultFacts}>
            <strong><span>★</span> 4.8</strong> Japanese · 320 m
          </span>
        </div>
        <div className={styles.request}>
          <Image src="/app-preview/native-request.webp" alt="" fill unoptimized loading="eager" onLoad={() => setLoaded(true)} />
          <span aria-hidden="true" className={styles.prompt} data-typing={length < prompt.length}>
            {prompt.slice(0, length)}
          </span>
        </div>
      </div>
    </div>
  );
}
