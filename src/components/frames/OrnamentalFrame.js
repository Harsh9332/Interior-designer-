import React from "react";
import styles from "@/styles/frames/OrnamentalFrame.module.css";

const CornerSVG = ({ className }) => (
  <svg
    viewBox="0 0 100 100"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    {/* Outer Curl */}
    <path d="M5,100 V35 Q5,5 35,5 H100" opacity="0.4" strokeWidth="1" />

    {/* Main Scroll */}
    <path d="M20,100 V45 Q20,20 45,20 H100" strokeWidth="2" />

    {/* Decorative Leaf/Swirl Inner */}
    <path d="M20,45 Q20,30 10,25" strokeWidth="1.5" />
    <path d="M45,20 Q30,20 25,10" strokeWidth="1.5" />

    {/* Floral Accent */}
    <circle cx="28" cy="28" r="4" fill="currentColor" stroke="none" />
    <path d="M28,28 Q38,38 48,28 T68,28" strokeWidth="1" opacity="0.8" />

    {/* Diamond tip */}
    <path d="M5,5 L15,15" strokeWidth="1" />
  </svg>
);

const CenterDecoration = () => (
  <svg viewBox="0 0 100 20" className={styles.centerDeco} fill="currentColor">
    <path d="M50,4 L45,10 L50,16 L55,10 Z" />
    <path d="M0,10 H40" stroke="currentColor" strokeWidth="1" />
    <path d="M60,10 H100" stroke="currentColor" strokeWidth="1" />
    <circle cx="50" cy="10" r="1.5" fill="white" />
  </svg>
);

export default function OrnamentalFrame({
  children,
  theme = "gold",
  className = "",
}) {
  return (
    <div className={`${styles.frameWrapper} ${styles[theme]} ${className}`}>
      {/* Corners */}
      <div className={`${styles.corner} ${styles.topLeft}`}>
        <CornerSVG className={styles.svgIcon} />
      </div>
      <div className={`${styles.corner} ${styles.topRight}`}>
        <CornerSVG className={styles.svgIcon} />
      </div>
      <div className={`${styles.corner} ${styles.bottomRight}`}>
        <CornerSVG className={styles.svgIcon} />
      </div>
      <div className={`${styles.corner} ${styles.bottomLeft}`}>
        <CornerSVG className={styles.svgIcon} />
      </div>

      {/* Connecting Lines & Decorations */}
      <div className={`${styles.line} ${styles.topLine}`}>
        <CenterDecoration />
      </div>
      <div className={`${styles.line} ${styles.bottomLine}`}>
        <CenterDecoration />
      </div>
      <div className={`${styles.line} ${styles.leftLine}`} />
      <div className={`${styles.line} ${styles.rightLine}`} />

      {/* Content Area */}
      <div className={styles.content}>{children}</div>
    </div>
  );
}
