// components/frames/CrystalFrame.jsx
import styles from "@/styles/frames/CrystalFrame.module.css";

export default function CrystalFrame({
  children,
  variant = "diamond",
  animated = true,
}) {
  return (
    <div
      className={`${styles.frame} ${styles[variant]} ${
        animated ? styles.animated : ""
      }`}
    >
      {/* Crystal Corners */}
      <div className={`${styles.crystal} ${styles.topLeft}`}>
        <svg viewBox="0 0 60 60">
          <defs>
            <linearGradient
              id="crystalGrad1"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.2" />
              <stop offset="50%" stopColor="currentColor" stopOpacity="1" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <polygon
            points="30,5 55,30 30,55 5,30"
            fill="url(#crystalGrad1)"
            stroke="currentColor"
            strokeWidth="2"
          />
          <polygon
            points="30,15 45,30 30,45 15,30"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.6"
          />
          <line
            x1="30"
            y1="5"
            x2="30"
            y2="55"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.3"
          />
          <line
            x1="5"
            y1="30"
            x2="55"
            y2="30"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.3"
          />
        </svg>
      </div>

      <div className={`${styles.crystal} ${styles.topRight}`}>
        <svg viewBox="0 0 60 60">
          <polygon
            points="30,5 55,30 30,55 5,30"
            fill="url(#crystalGrad1)"
            stroke="currentColor"
            strokeWidth="2"
          />
          <polygon
            points="30,15 45,30 30,45 15,30"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.6"
          />
          <line
            x1="30"
            y1="5"
            x2="30"
            y2="55"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.3"
          />
          <line
            x1="5"
            y1="30"
            x2="55"
            y2="30"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.3"
          />
        </svg>
      </div>

      <div className={`${styles.crystal} ${styles.bottomLeft}`}>
        <svg viewBox="0 0 60 60">
          <polygon
            points="30,5 55,30 30,55 5,30"
            fill="url(#crystalGrad1)"
            stroke="currentColor"
            strokeWidth="2"
          />
          <polygon
            points="30,15 45,30 30,45 15,30"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.6"
          />
          <line
            x1="30"
            y1="5"
            x2="30"
            y2="55"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.3"
          />
          <line
            x1="5"
            y1="30"
            x2="55"
            y2="30"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.3"
          />
        </svg>
      </div>

      <div className={`${styles.crystal} ${styles.bottomRight}`}>
        <svg viewBox="0 0 60 60">
          <polygon
            points="30,5 55,30 30,55 5,30"
            fill="url(#crystalGrad1)"
            stroke="currentColor"
            strokeWidth="2"
          />
          <polygon
            points="30,15 45,30 30,45 15,30"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.6"
          />
          <line
            x1="30"
            y1="5"
            x2="30"
            y2="55"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.3"
          />
          <line
            x1="5"
            y1="30"
            x2="55"
            y2="30"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.3"
          />
        </svg>
      </div>

      {/* Geometric Border Pattern */}
      <div className={styles.borderPattern}>
        {/* Top */}
        <svg className={styles.topPattern} viewBox="0 0 400 20">
          {[...Array(8)].map((_, i) => (
            <g key={i} transform={`translate(${i * 50}, 0)`}>
              <polygon
                points="25,5 30,10 25,15 20,10"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
            </g>
          ))}
        </svg>

        {/* Bottom */}
        <svg className={styles.bottomPattern} viewBox="0 0 400 20">
          {[...Array(8)].map((_, i) => (
            <g key={i} transform={`translate(${i * 50}, 0)`}>
              <polygon
                points="25,5 30,10 25,15 20,10"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
            </g>
          ))}
        </svg>
      </div>

      {/* Light Rays */}
      <div className={styles.lightRays}>
        <div className={styles.ray} />
        <div className={styles.ray} />
        <div className={styles.ray} />
      </div>

      {/* Content */}
      <div className={styles.content}>{children}</div>
    </div>
  );
}
