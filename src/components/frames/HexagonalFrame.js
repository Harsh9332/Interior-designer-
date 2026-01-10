// components/frames/HexagonalFrame.jsx
import styles from "@/styles/frames/HexagonalFrame.module.css";

export default function HexagonalFrame({
  children,
  variant = "gold",
  size = "medium",
  animated = true,
}) {
  return (
    <div
      className={`${styles.frame} ${styles[variant]} ${styles[size]} ${
        animated ? styles.animated : ""
      }`}
    >
      {/* Corner Hexagons */}
      <div className={`${styles.cornerHex} ${styles.topLeft}`}>
        <svg viewBox="0 0 100 100">
          <polygon
            points="50,5 90,30 90,70 50,95 10,70 10,30"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <polygon
            points="50,15 80,35 80,65 50,85 20,65 20,35"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.5"
          />
          <circle cx="50" cy="50" r="8" fill="currentColor" />
        </svg>
      </div>
      <div className={`${styles.cornerHex} ${styles.topRight}`}>
        <svg viewBox="0 0 100 100">
          <polygon
            points="50,5 90,30 90,70 50,95 10,70 10,30"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <polygon
            points="50,15 80,35 80,65 50,85 20,65 20,35"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.5"
          />
          <circle cx="50" cy="50" r="8" fill="currentColor" />
        </svg>
      </div>
      <div className={`${styles.cornerHex} ${styles.bottomLeft}`}>
        <svg viewBox="0 0 100 100">
          <polygon
            points="50,5 90,30 90,70 50,95 10,70 10,30"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <polygon
            points="50,15 80,35 80,65 50,85 20,65 20,35"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.5"
          />
          <circle cx="50" cy="50" r="8" fill="currentColor" />
        </svg>
      </div>
      <div className={`${styles.cornerHex} ${styles.bottomRight}`}>
        <svg viewBox="0 0 100 100">
          <polygon
            points="50,5 90,30 90,70 50,95 10,70 10,30"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <polygon
            points="50,15 80,35 80,65 50,85 20,65 20,35"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.5"
          />
          <circle cx="50" cy="50" r="8" fill="currentColor" />
        </svg>
      </div>

      {/* Border Lines */}
      <div className={styles.borderTop} />
      <div className={styles.borderRight} />
      <div className={styles.borderBottom} />
      <div className={styles.borderLeft} />

      {/* Content */}
      <div className={styles.content}>{children}</div>

      {/* Decorative Elements */}
      <div className={styles.shimmer} />
    </div>
  );
}
