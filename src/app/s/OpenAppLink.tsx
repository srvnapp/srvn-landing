"use client";

import { useState } from "react";
import type { OpenAppCopy } from "@/i18n/sharing";
import styles from "./sharing.module.css";

/** A custom scheme is attempted only by a deliberate click, with no redirect timers. */
export default function OpenAppLink({ href, copy }: { href: string; copy: OpenAppCopy }) {
  const [attempted, setAttempted] = useState(false);
  return (
    <div className={styles.openSection}>
      <p className={styles.smallLabel}>{copy.installed}</p>
      <a
        className={styles.openLink}
        href={href}
        rel="noreferrer"
        onClick={() => setAttempted(true)}
      >
        {copy.open} <span aria-hidden="true">↗</span>
      </a>
      {attempted && (
        <p className={styles.help} role="status">{copy.help}</p>
      )}
    </div>
  );
}
