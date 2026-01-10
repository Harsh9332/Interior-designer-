import styles from "@/styles/frames/DiamondFrame.module.css";

export default function DiamondFrame({
  children,
  variant = "gold",
  glow = true,
}) {
  return (
    <div
      className={`${styles.frame} ${styles[variant]} ${
        glow ? styles.glow : ""
      }`}
    >
      {/* Diamond Corner Pieces */}
      <div className={`${styles.diamondCorner} ${styles.tl}`}>
        <svg viewBox="0 0 100 100" className={styles.diamondSvg}>
          <polygon
            points="50,5 95,50 50,95 5,50"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <polygon
            points="50,15 85,50 50,85 15,50"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.5"
          />
          <polygon
            points="50,25 75,50 50,75 25,50"
            fill="currentColor"
            opacity="0.1"
          />
          <circle cx="50" cy="50" r="5" fill="currentColor" />
          <circle cx="50" cy="20" r="2" fill="currentColor" opacity="0.7" />
          <circle cx="80" cy="50" r="2" fill="currentColor" opacity="0.7" />
          <circle cx="50" cy="80" r="2" fill="currentColor" opacity="0.7" />
          <circle cx="20" cy="50" r="2" fill="currentColor" opacity="0.7" />
        </svg>
      </div>

      <div className={`${styles.diamondCorner} ${styles.tr}`}>
        <svg viewBox="0 0 100 100" className={styles.diamondSvg}>
          <polygon
            points="50,5 95,50 50,95 5,50"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <polygon
            points="50,15 85,50 50,85 15,50"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.5"
          />
          <polygon
            points="50,25 75,50 50,75 25,50"
            fill="currentColor"
            opacity="0.1"
          />
          <circle cx="50" cy="50" r="5" fill="currentColor" />
          <circle cx="50" cy="20" r="2" fill="currentColor" opacity="0.7" />
          <circle cx="80" cy="50" r="2" fill="currentColor" opacity="0.7" />
          <circle cx="50" cy="80" r="2" fill="currentColor" opacity="0.7" />
          <circle cx="20" cy="50" r="2" fill="currentColor" opacity="0.7" />
        </svg>
      </div>

      <div className={`${styles.diamondCorner} ${styles.bl}`}>
        <svg viewBox="0 0 100 100" className={styles.diamondSvg}>
          <polygon
            points="50,5 95,50 50,95 5,50"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <polygon
            points="50,15 85,50 50,85 15,50"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.5"
          />
          <polygon
            points="50,25 75,50 50,75 25,50"
            fill="currentColor"
            opacity="0.1"
          />
          <circle cx="50" cy="50" r="5" fill="currentColor" />
          <circle cx="50" cy="20" r="2" fill="currentColor" opacity="0.7" />
          <circle cx="80" cy="50" r="2" fill="currentColor" opacity="0.7" />
          <circle cx="50" cy="80" r="2" fill="currentColor" opacity="0.7" />
          <circle cx="20" cy="50" r="2" fill="currentColor" opacity="0.7" />
        </svg>
      </div>

      <div className={`${styles.diamondCorner} ${styles.br}`}>
        <svg viewBox="0 0 100 100" className={styles.diamondSvg}>
          <polygon
            points="50,5 95,50 50,95 5,50"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <polygon
            points="50,15 85,50 50,85 15,50"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.5"
          />
          <polygon
            points="50,25 75,50 50,75 25,50"
            fill="currentColor"
            opacity="0.1"
          />
          <circle cx="50" cy="50" r="5" fill="currentColor" />
          <circle cx="50" cy="20" r="2" fill="currentColor" opacity="0.7" />
          <circle cx="80" cy="50" r="2" fill="currentColor" opacity="0.7" />
          <circle cx="50" cy="80" r="2" fill="currentColor" opacity="0.7" />
          <circle cx="20" cy="50" r="2" fill="currentColor" opacity="0.7" />
        </svg>
      </div>

      {/* Diamond Chain Borders */}
      <div className={`${styles.chain} ${styles.chainTop}`}>
        <svg viewBox="0 0 200 20" className={styles.chainSvg}>
          {[0, 30, 60, 90, 120, 150, 170].map((x, i) => (
            <g key={i}>
              <polygon
                points={`${x + 10},3 ${x + 17},10 ${x + 10},17 ${x + 3},10`}
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
              <circle
                cx={x + 10}
                cy={10}
                r="2"
                fill="currentColor"
                opacity="0.5"
              />
            </g>
          ))}
        </svg>
      </div>

      <div className={`${styles.chain} ${styles.chainBottom}`}>
        <svg viewBox="0 0 200 20" className={styles.chainSvg}>
          {[0, 30, 60, 90, 120, 150, 170].map((x, i) => (
            <g key={i}>
              <polygon
                points={`${x + 10},3 ${x + 17},10 ${x + 10},17 ${x + 3},10`}
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
              <circle
                cx={x + 10}
                cy={10}
                r="2"
                fill="currentColor"
                opacity="0.5"
              />
            </g>
          ))}
        </svg>
      </div>

      <div className={styles.innerBorder}></div>

      <div className={styles.content}>{children}</div>
    </div>
  );
}
