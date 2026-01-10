import styles from "@/styles/frames/ElegantScrollFrame.module.css";

export default function ElegantScrollFrame({ children, variant = "gold" }) {
  return (
    <div className={`${styles.frame} ${styles[variant]}`}>
      {/* Scroll Corners */}
      <div className={`${styles.scroll} ${styles.scrollTL}`}>
        <svg viewBox="0 0 100 100" className={styles.scrollSvg}>
          {/* Main scroll curve */}
          <path
            d="M90,10 Q70,10 60,20 Q50,30 50,50 Q50,70 40,80 Q30,90 10,90"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Inner scroll */}
          <path
            d="M85,20 Q70,20 62,28 Q54,36 54,50 Q54,65 45,74 Q36,83 20,83"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            opacity="0.6"
          />
          {/* Curl at start */}
          <path
            d="M95,5 Q100,15 90,10"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          {/* Curl at end */}
          <path
            d="M5,95 Q15,100 10,90"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          {/* Decorative dots */}
          <circle cx="72" cy="28" r="3" fill="currentColor" />
          <circle cx="28" cy="72" r="3" fill="currentColor" />
          <circle cx="50" cy="50" r="4" fill="currentColor" opacity="0.7" />
          {/* Leaf accent */}
          <path
            d="M60,45 Q55,40 60,35 Q65,40 60,45"
            fill="currentColor"
            opacity="0.5"
          />
          <path
            d="M40,55 Q35,60 40,65 Q45,60 40,55"
            fill="currentColor"
            opacity="0.5"
          />
        </svg>
      </div>

      <div className={`${styles.scroll} ${styles.scrollTR}`}>
        <svg viewBox="0 0 100 100" className={styles.scrollSvg}>
          <path
            d="M10,10 Q30,10 40,20 Q50,30 50,50 Q50,70 60,80 Q70,90 90,90"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M15,20 Q30,20 38,28 Q46,36 46,50 Q46,65 55,74 Q64,83 80,83"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            opacity="0.6"
          />
          <path
            d="M5,5 Q0,15 10,10"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M95,95 Q85,100 90,90"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="28" cy="28" r="3" fill="currentColor" />
          <circle cx="72" cy="72" r="3" fill="currentColor" />
          <circle cx="50" cy="50" r="4" fill="currentColor" opacity="0.7" />
        </svg>
      </div>

      <div className={`${styles.scroll} ${styles.scrollBL}`}>
        <svg viewBox="0 0 100 100" className={styles.scrollSvg}>
          <path
            d="M90,90 Q70,90 60,80 Q50,70 50,50 Q50,30 40,20 Q30,10 10,10"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M85,80 Q70,80 62,72 Q54,64 54,50 Q54,35 45,26 Q36,17 20,17"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            opacity="0.6"
          />
          <path
            d="M95,95 Q100,85 90,90"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M5,5 Q15,0 10,10"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="72" cy="72" r="3" fill="currentColor" />
          <circle cx="28" cy="28" r="3" fill="currentColor" />
        </svg>
      </div>

      <div className={`${styles.scroll} ${styles.scrollBR}`}>
        <svg viewBox="0 0 100 100" className={styles.scrollSvg}>
          <path
            d="M10,90 Q30,90 40,80 Q50,70 50,50 Q50,30 60,20 Q70,10 90,10"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M15,80 Q30,80 38,72 Q46,64 46,50 Q46,35 55,26 Q64,17 80,17"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            opacity="0.6"
          />
          <path
            d="M5,95 Q0,85 10,90"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M95,5 Q85,0 90,10"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="28" cy="72" r="3" fill="currentColor" />
          <circle cx="72" cy="28" r="3" fill="currentColor" />
        </svg>
      </div>

      {/* Connecting Lines */}
      <div className={`${styles.line} ${styles.lineTop}`}></div>
      <div className={`${styles.line} ${styles.lineBottom}`}></div>
      <div className={`${styles.line} ${styles.lineLeft}`}></div>
      <div className={`${styles.line} ${styles.lineRight}`}></div>

      <div className={styles.content}>{children}</div>
    </div>
  );
}
