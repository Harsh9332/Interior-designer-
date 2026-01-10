// components/frames/GeometricLuxuryFrame.jsx
import styles from "@/styles/frames/GeometricLuxuryFrame.module.css";

export default function GeometricLuxuryFrame({
  children,
  variant = "gold",
  pattern = "lines",
}) {
  return (
    <div className={`${styles.frame} ${styles[variant]} ${styles[pattern]}`}>
      {/* Corner Triangles */}
      <div className={`${styles.triangle} ${styles.tl}`}>
        <svg viewBox="0 0 100 100">
          <polygon points="0,0 100,0 0,100" fill="currentColor" opacity="0.1" />
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="100"
            stroke="currentColor"
            strokeWidth="3"
          />
          <line
            x1="0"
            y1="0"
            x2="100"
            y2="0"
            stroke="currentColor"
            strokeWidth="3"
          />
          <line
            x1="0"
            y1="100"
            x2="100"
            y2="0"
            stroke="currentColor"
            strokeWidth="2"
          />
          <line
            x1="0"
            y1="70"
            x2="70"
            y2="0"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.5"
          />
          <line
            x1="0"
            y1="40"
            x2="40"
            y2="0"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.3"
          />
        </svg>
      </div>

      <div className={`${styles.triangle} ${styles.tr}`}>
        <svg viewBox="0 0 100 100">
          <polygon
            points="100,0 100,100 0,0"
            fill="currentColor"
            opacity="0.1"
          />
          <line
            x1="100"
            y1="0"
            x2="100"
            y2="100"
            stroke="currentColor"
            strokeWidth="3"
          />
          <line
            x1="0"
            y1="0"
            x2="100"
            y2="0"
            stroke="currentColor"
            strokeWidth="3"
          />
          <line
            x1="0"
            y1="0"
            x2="100"
            y2="100"
            stroke="currentColor"
            strokeWidth="2"
          />
          <line
            x1="30"
            y1="0"
            x2="100"
            y2="70"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.5"
          />
          <line
            x1="60"
            y1="0"
            x2="100"
            y2="40"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.3"
          />
        </svg>
      </div>

      <div className={`${styles.triangle} ${styles.bl}`}>
        <svg viewBox="0 0 100 100">
          <polygon
            points="0,100 100,100 0,0"
            fill="currentColor"
            opacity="0.1"
          />
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="100"
            stroke="currentColor"
            strokeWidth="3"
          />
          <line
            x1="0"
            y1="100"
            x2="100"
            y2="100"
            stroke="currentColor"
            strokeWidth="3"
          />
          <line
            x1="0"
            y1="0"
            x2="100"
            y2="100"
            stroke="currentColor"
            strokeWidth="2"
          />
          <line
            x1="0"
            y1="30"
            x2="70"
            y2="100"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.5"
          />
          <line
            x1="0"
            y1="60"
            x2="40"
            y2="100"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.3"
          />
        </svg>
      </div>

      <div className={`${styles.triangle} ${styles.br}`}>
        <svg viewBox="0 0 100 100">
          <polygon
            points="100,100 100,0 0,100"
            fill="currentColor"
            opacity="0.1"
          />
          <line
            x1="100"
            y1="0"
            x2="100"
            y2="100"
            stroke="currentColor"
            strokeWidth="3"
          />
          <line
            x1="0"
            y1="100"
            x2="100"
            y2="100"
            stroke="currentColor"
            strokeWidth="3"
          />
          <line
            x1="0"
            y1="100"
            x2="100"
            y2="0"
            stroke="currentColor"
            strokeWidth="2"
          />
          <line
            x1="30"
            y1="100"
            x2="100"
            y2="30"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.5"
          />
          <line
            x1="60"
            y1="100"
            x2="100"
            y2="60"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.3"
          />
        </svg>
      </div>

      {/* Edge Decorations */}
      <div className={styles.edgeDecor}>
        <div className={styles.topEdge}>
          {[...Array(6)].map((_, i) => (
            <div key={i} className={styles.edgeBlock} />
          ))}
        </div>
        <div className={styles.bottomEdge}>
          {[...Array(6)].map((_, i) => (
            <div key={i} className={styles.edgeBlock} />
          ))}
        </div>
        <div className={styles.leftEdge}>
          {[...Array(4)].map((_, i) => (
            <div key={i} className={styles.edgeBlock} />
          ))}
        </div>
        <div className={styles.rightEdge}>
          {[...Array(4)].map((_, i) => (
            <div key={i} className={styles.edgeBlock} />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className={styles.content}>{children}</div>

      {/* Animated Border */}
      <div className={styles.animatedBorder} />
    </div>
  );
}
