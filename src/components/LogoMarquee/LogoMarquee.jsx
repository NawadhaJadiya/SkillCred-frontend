import React, { useMemo } from "react";
import styles from "./LogoMarquee.module.css";

export default function LogoMarquee({
  logos = [],
  speed = 20,
  height = "72px",
  gap = "24px",
  direction = "left",
  pauseOnHover = true,
}) {
  if (!logos || logos.length === 0) return null;

  const duplicated = useMemo(() => [...logos, ...logos], [logos]);
  const duration = `${Math.max(6, speed)}s`;
  const animDirection = direction === "left" ? "normal" : "reverse";

  return (
    <div className={styles.marqueeRoot} role="region" aria-label="Partners and supporters">
      <div
        className={styles.marqueeTrack}
        style={{
          animation: `${styles.marqueeScroll} ${duration} linear infinite`,
          animationDirection: animDirection,
          gap: gap,
        }}
        onMouseEnter={(e) => {
          if (pauseOnHover) e.currentTarget.style.animationPlayState = "paused";
        }}
        onMouseLeave={(e) => {
          if (pauseOnHover) e.currentTarget.style.animationPlayState = "running";
        }}
      >
        {duplicated.map((logo, idx) => (
          <div
            key={`${logo.src}-${idx}`}
            className={styles.marqueeItem}
            aria-hidden={idx >= logos.length ? "true" : "false"}
          >
            <img
              src={logo.src}
              alt={logo.alt ?? `logo-${idx}`}
              className={styles.marqueeImg}
              style={{ ["--logo-height"]: height }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
