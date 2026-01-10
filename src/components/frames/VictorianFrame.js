import styles from "@/styles/frames/VictorianFrame.module.css";

export default function VictorianFrame({
  children,
  variant = "gold",
  animated = true,
}) {
  return (
    <div
      className={`${styles.frame} ${styles[variant]} ${
        animated ? styles.animated : ""
      }`}
    >
      {/* Outer Decorative Border */}
      <div className={styles.outerBorder}>
        <svg
          className={styles.outerSvg}
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern
              id="victorianPattern"
              x="0"
              y="0"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="10" cy="10" r="1" fill="currentColor" opacity="0.3" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#victorianPattern)" />
        </svg>
      </div>

      {/* Ornate Corners */}
      <div className={`${styles.ornateCorner} ${styles.tl}`}>
        <svg viewBox="0 0 120 120" className={styles.ornateSvg}>
          {/* Main flourish */}
          <path
            d="M10,120 C10,60 60,10 120,10"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          />
          <path
            d="M20,120 C20,70 70,20 120,20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            opacity="0.6"
          />

          {/* Spiral decorations */}
          <path
            d="M30,90 Q10,70 30,50 Q50,30 70,50"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="30" cy="90" r="5" fill="currentColor" />
          <circle cx="70" cy="50" r="4" fill="currentColor" />

          {/* Leaf motifs */}
          <path
            d="M50,80 Q40,70 50,60 Q60,70 50,80"
            fill="currentColor"
            opacity="0.6"
          />
          <path
            d="M80,50 Q70,40 80,30 Q90,40 80,50"
            fill="currentColor"
            opacity="0.6"
          />

          {/* Small dots */}
          <circle cx="45" cy="70" r="2" fill="currentColor" opacity="0.5" />
          <circle cx="70" cy="45" r="2" fill="currentColor" opacity="0.5" />
          <circle cx="55" cy="55" r="2.5" fill="currentColor" opacity="0.7" />

          {/* Diamond accent */}
          <path d="M40,60 L45,55 L50,60 L45,65 Z" fill="currentColor" />
        </svg>
      </div>

      <div className={`${styles.ornateCorner} ${styles.tr}`}>
        <svg viewBox="0 0 120 120" className={styles.ornateSvg}>
          <path
            d="M110,120 C110,60 60,10 0,10"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          />
          <path
            d="M100,120 C100,70 50,20 0,20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            opacity="0.6"
          />
          <path
            d="M90,90 Q110,70 90,50 Q70,30 50,50"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="90" cy="90" r="5" fill="currentColor" />
          <circle cx="50" cy="50" r="4" fill="currentColor" />
          <path
            d="M70,80 Q80,70 70,60 Q60,70 70,80"
            fill="currentColor"
            opacity="0.6"
          />
          <path
            d="M40,50 Q50,40 40,30 Q30,40 40,50"
            fill="currentColor"
            opacity="0.6"
          />
          <circle cx="75" cy="70" r="2" fill="currentColor" opacity="0.5" />
          <circle cx="50" cy="45" r="2" fill="currentColor" opacity="0.5" />
          <path d="M80,60 L75,55 L70,60 L75,65 Z" fill="currentColor" />
        </svg>
      </div>

      <div className={`${styles.ornateCorner} ${styles.bl}`}>
        <svg viewBox="0 0 120 120" className={styles.ornateSvg}>
          <path
            d="M10,0 C10,60 60,110 120,110"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          />
          <path
            d="M20,0 C20,50 70,100 120,100"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            opacity="0.6"
          />
          <path
            d="M30,30 Q10,50 30,70 Q50,90 70,70"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="30" cy="30" r="5" fill="currentColor" />
          <circle cx="70" cy="70" r="4" fill="currentColor" />
          <path
            d="M50,40 Q40,50 50,60 Q60,50 50,40"
            fill="currentColor"
            opacity="0.6"
          />
          <path
            d="M80,70 Q70,80 80,90 Q90,80 80,70"
            fill="currentColor"
            opacity="0.6"
          />
        </svg>
      </div>

      <div className={`${styles.ornateCorner} ${styles.br}`}>
        <svg viewBox="0 0 120 120" className={styles.ornateSvg}>
          <path
            d="M110,0 C110,60 60,110 0,110"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          />
          <path
            d="M100,0 C100,50 50,100 0,100"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            opacity="0.6"
          />
          <path
            d="M90,30 Q110,50 90,70 Q70,90 50,70"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="90" cy="30" r="5" fill="currentColor" />
          <circle cx="50" cy="70" r="4" fill="currentColor" />
          <path
            d="M70,40 Q80,50 70,60 Q60,50 70,40"
            fill="currentColor"
            opacity="0.6"
          />
          <path
            d="M40,70 Q50,80 40,90 Q30,80 40,70"
            fill="currentColor"
            opacity="0.6"
          />
        </svg>
      </div>

      {/* Decorative Side Elements */}
      <div className={`${styles.sideDecor} ${styles.sideTop}`}>
        <svg viewBox="0 0 300 30" className={styles.sideDecoSvg}>
          <path
            d="M0,15 L100,15"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.4"
          />
          <path
            d="M200,15 L300,15"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.4"
          />

          {/* Central medallion */}
          <circle
            cx="150"
            cy="15"
            r="8"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="150" cy="15" r="4" fill="currentColor" />

          {/* Flourishes */}
          <path
            d="M110,15 Q130,5 150,15 T190,15"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
          />
          <circle cx="120" cy="12" r="2" fill="currentColor" opacity="0.6" />
          <circle cx="180" cy="12" r="2" fill="currentColor" opacity="0.6" />

          {/* Small diamonds */}
          <path
            d="M105,15 L108,12 L111,15 L108,18 Z"
            fill="currentColor"
            opacity="0.7"
          />
          <path
            d="M189,15 L192,12 L195,15 L192,18 Z"
            fill="currentColor"
            opacity="0.7"
          />
        </svg>
      </div>

      <div className={`${styles.sideDecor} ${styles.sideBottom}`}>
        <svg viewBox="0 0 300 30" className={styles.sideDecoSvg}>
          <path
            d="M0,15 L100,15"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.4"
          />
          <path
            d="M200,15 L300,15"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.4"
          />
          <circle
            cx="150"
            cy="15"
            r="8"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="150" cy="15" r="4" fill="currentColor" />
          <path
            d="M110,15 Q130,25 150,15 T190,15"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
          />
          <circle cx="120" cy="18" r="2" fill="currentColor" opacity="0.6" />
          <circle cx="180" cy="18" r="2" fill="currentColor" opacity="0.6" />
        </svg>
      </div>

      <div className={styles.content}>{children}</div>
    </div>
  );
}
