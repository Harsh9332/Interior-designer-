// components/frames/RoyalCrestFrame.jsx
import styles from "@/styles/frames/RoyalCrestFrame.module.css";

export default function RoyalCrestFrame({
  children,
  variant = "gold",
  showCrown = true,
}) {
  return (
    <div className={`${styles.frame} ${styles[variant]}`}>
      {/* Top Crown */}
      {showCrown && (
        <div className={styles.crown}>
          <svg viewBox="0 0 200 80" className={styles.crownSvg}>
            {/* Crown Base */}
            <path
              d="M20,60 L180,60 L170,70 L30,70 Z"
              fill="currentColor"
              opacity="0.8"
            />

            {/* Crown Points */}
            <path
              d="M40,60 L50,20 L60,60"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M70,60 L80,30 L90,60"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M100,60 L100,10 L100,60"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
            />
            <path
              d="M110,60 L120,30 L130,60"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M140,60 L150,20 L160,60"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />

            {/* Jewels */}
            <circle cx="50" cy="20" r="5" fill="currentColor" />
            <circle cx="80" cy="30" r="5" fill="currentColor" />
            <circle cx="100" cy="10" r="8" fill="currentColor" />
            <circle cx="120" cy="30" r="5" fill="currentColor" />
            <circle cx="150" cy="20" r="5" fill="currentColor" />

            {/* Cross on top */}
            <path
              d="M100,5 L100,15 M95,10 L105,10"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
        </div>
      )}

      {/* Ornamental Corners */}
      <div className={`${styles.corner} ${styles.topLeft}`}>
        <svg viewBox="0 0 100 100">
          <path
            d="M10,90 Q10,10 90,10"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M15,85 Q15,15 85,15"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.6"
          />
          <circle cx="50" cy="50" r="5" fill="currentColor" />
          <path
            d="M30,70 Q30,30 70,30"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            opacity="0.4"
          />
        </svg>
      </div>

      <div className={`${styles.corner} ${styles.topRight}`}>
        <svg viewBox="0 0 100 100">
          <path
            d="M90,90 Q90,10 10,10"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M85,85 Q85,15 15,15"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.6"
          />
          <circle cx="50" cy="50" r="5" fill="currentColor" />
          <path
            d="M70,70 Q70,30 30,30"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            opacity="0.4"
          />
        </svg>
      </div>

      <div className={`${styles.corner} ${styles.bottomLeft}`}>
        <svg viewBox="0 0 100 100">
          <path
            d="M10,10 Q10,90 90,90"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M15,15 Q15,85 85,85"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.6"
          />
          <circle cx="50" cy="50" r="5" fill="currentColor" />
          <path
            d="M30,30 Q30,70 70,70"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            opacity="0.4"
          />
        </svg>
      </div>

      <div className={`${styles.corner} ${styles.bottomRight}`}>
        <svg viewBox="0 0 100 100">
          <path
            d="M90,10 Q90,90 10,90"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M85,15 Q85,85 15,85"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.6"
          />
          <circle cx="50" cy="50" r="5" fill="currentColor" />
          <path
            d="M70,30 Q70,70 30,70"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            opacity="0.4"
          />
        </svg>
      </div>

      {/* Side Decorations */}
      <div className={styles.sideDecor}>
        <svg viewBox="0 0 20 200" className={styles.leftDecor}>
          <path
            d="M10,0 Q5,50 10,100 Q5,150 10,200"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="10" cy="50" r="3" fill="currentColor" />
          <circle cx="10" cy="100" r="4" fill="currentColor" />
          <circle cx="10" cy="150" r="3" fill="currentColor" />
        </svg>
        <svg viewBox="0 0 20 200" className={styles.rightDecor}>
          <path
            d="M10,0 Q15,50 10,100 Q15,150 10,200"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="10" cy="50" r="3" fill="currentColor" />
          <circle cx="10" cy="100" r="4" fill="currentColor" />
          <circle cx="10" cy="150" r="3" fill="currentColor" />
        </svg>
      </div>

      {/* Content */}
      <div className={styles.content}>{children}</div>

      {/* Bottom Crest */}
      <div className={styles.bottomCrest}>
        <svg viewBox="0 0 150 40">
          <path
            d="M10,20 Q40,5 75,20 T140,20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="75" cy="20" r="6" fill="currentColor" />
          <circle cx="40" cy="12" r="3" fill="currentColor" opacity="0.7" />
          <circle cx="110" cy="12" r="3" fill="currentColor" opacity="0.7" />
          <path
            d="M70,20 L75,15 L80,20 L75,25 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>
      </div>
    </div>
  );
}
