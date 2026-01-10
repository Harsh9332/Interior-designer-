import styles from "@/styles/frames/GrandHeroFrame.module.css";

export default function GrandHeroFrame({ children, variant = "gold" }) {
  return (
    <div className={`${styles.grandFrame} ${styles[variant]}`}>
      {/* Animated Background Glow */}
      <div className={styles.glowBackground}></div>

      {/* Multiple Layer Borders */}
      <div className={styles.borderLayer1}></div>
      <div className={styles.borderLayer2}></div>
      <div className={styles.borderLayer3}></div>

      {/* Grand Corner Pieces */}
      {["tl", "tr", "bl", "br"].map((pos) => (
        <div key={pos} className={`${styles.grandCorner} ${styles[pos]}`}>
          <svg viewBox="0 0 150 150" className={styles.grandCornerSvg}>
            {/* Outer Arc */}
            <path
              d={
                pos.includes("t")
                  ? pos === "tl"
                    ? "M0,150 L0,40 Q0,0 40,0 L150,0"
                    : "M150,150 L150,40 Q150,0 110,0 L0,0"
                  : pos === "bl"
                  ? "M0,0 L0,110 Q0,150 40,150 L150,150"
                  : "M150,0 L150,110 Q150,150 110,150 L0,150"
              }
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
            />

            {/* Inner Arc */}
            <path
              d={
                pos.includes("t")
                  ? pos === "tl"
                    ? "M10,150 L10,45 Q10,10 45,10 L150,10"
                    : "M140,150 L140,45 Q140,10 105,10 L0,10"
                  : pos === "bl"
                  ? "M10,0 L10,105 Q10,140 45,140 L150,140"
                  : "M140,0 L140,105 Q140,140 105,140 L0,140"
              }
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              opacity="0.5"
            />

            {/* Decorative Spiral */}
            <g className={styles.spiralGroup}>
              <path
                d={
                  pos === "tl"
                    ? "M30,120 Q15,90 40,60 Q65,30 100,45"
                    : pos === "tr"
                    ? "M120,120 Q135,90 110,60 Q85,30 50,45"
                    : pos === "bl"
                    ? "M30,30 Q15,60 40,90 Q65,120 100,105"
                    : "M120,30 Q135,60 110,90 Q85,120 50,105"
                }
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className={styles.spiral}
              />
            </g>

            {/* Ornamental Elements */}
            <circle
              cx={pos.includes("l") ? 35 : 115}
              cy={pos.includes("t") ? 35 : 115}
              r="8"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
            <circle
              cx={pos.includes("l") ? 35 : 115}
              cy={pos.includes("t") ? 35 : 115}
              r="4"
              fill="currentColor"
            />

            {/* Fleur-de-lis inspired */}
            <path
              d={
                pos.includes("l")
                  ? `M50,${pos.includes("t") ? 70 : 80} Q45,${
                      pos.includes("t") ? 60 : 90
                    } 50,${pos.includes("t") ? 50 : 100} Q55,${
                      pos.includes("t") ? 60 : 90
                    } 50,${pos.includes("t") ? 70 : 80}`
                  : `M100,${pos.includes("t") ? 70 : 80} Q95,${
                      pos.includes("t") ? 60 : 90
                    } 100,${pos.includes("t") ? 50 : 100} Q105,${
                      pos.includes("t") ? 60 : 90
                    } 100,${pos.includes("t") ? 70 : 80}`
              }
              fill="currentColor"
              opacity="0.7"
            />

            {/* Diamond accents */}
            <path
              d={`M${pos.includes("l") ? 60 : 90},${
                pos.includes("t") ? 40 : 110
              } l5,-5 l5,5 l-5,5 z`}
              fill="currentColor"
              opacity="0.8"
            />

            {/* Small decorative dots */}
            <circle
              cx={pos.includes("l") ? 25 : 125}
              cy={pos.includes("t") ? 60 : 90}
              r="2"
              fill="currentColor"
              opacity="0.6"
            />
            <circle
              cx={pos.includes("l") ? 60 : 90}
              cy={pos.includes("t") ? 25 : 125}
              r="2"
              fill="currentColor"
              opacity="0.6"
            />
            <circle
              cx={pos.includes("l") ? 45 : 105}
              cy={pos.includes("t") ? 45 : 105}
              r="3"
              fill="currentColor"
              opacity="0.5"
            />
          </svg>
        </div>
      ))}

      {/* Top Ornamental Bar */}
      <div className={styles.topBar}>
        <svg
          viewBox="0 0 400 50"
          className={styles.topBarSvg}
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Lines */}
          <path
            d="M0,25 L120,25"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.4"
          />
          <path
            d="M280,25 L400,25"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.4"
          />

          {/* Central Crown Motif */}
          <path
            d="M170,25 Q175,10 185,18 Q195,5 200,15 Q205,5 215,18 Q225,10 230,25"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="200" cy="25" r="6" fill="currentColor" />
          <circle
            cx="200"
            cy="25"
            r="10"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />

          {/* Side Flourishes */}
          <path
            d="M130,25 Q145,15 160,25 T190,25"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
          />
          <path
            d="M210,25 Q225,35 240,25 T270,25"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
          />

          {/* Accent dots */}
          <circle cx="140" cy="25" r="2" fill="currentColor" opacity="0.7" />
          <circle cx="260" cy="25" r="2" fill="currentColor" opacity="0.7" />
          <circle cx="175" cy="20" r="1.5" fill="currentColor" opacity="0.6" />
          <circle cx="225" cy="20" r="1.5" fill="currentColor" opacity="0.6" />
        </svg>
      </div>

      {/* Bottom Ornamental Bar */}
      <div className={styles.bottomBar}>
        <svg
          viewBox="0 0 400 50"
          className={styles.bottomBarSvg}
          preserveAspectRatio="xMidYMid meet"
        >
          <path
            d="M0,25 L120,25"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.4"
          />
          <path
            d="M280,25 L400,25"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.4"
          />

          {/* Inverted Crown */}
          <path
            d="M170,25 Q175,40 185,32 Q195,45 200,35 Q205,45 215,32 Q225,40 230,25"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="200" cy="25" r="6" fill="currentColor" />
          <circle
            cx="200"
            cy="25"
            r="10"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />

          <path
            d="M130,25 Q145,35 160,25 T190,25"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
          />
          <path
            d="M210,25 Q225,15 240,25 T270,25"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
          />

          <circle cx="140" cy="25" r="2" fill="currentColor" opacity="0.7" />
          <circle cx="260" cy="25" r="2" fill="currentColor" opacity="0.7" />
        </svg>
      </div>

      {/* Side Ornamental Bars */}
      <div className={styles.leftBar}>
        <svg
          viewBox="0 0 50 200"
          className={styles.sideBarSvg}
          preserveAspectRatio="xMidYMid meet"
        >
          <path
            d="M25,0 L25,60"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.4"
          />
          <path
            d="M25,140 L25,200"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.4"
          />
          <circle
            cx="25"
            cy="100"
            r="8"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="25" cy="100" r="4" fill="currentColor" />
          <path
            d="M25,70 Q15,85 25,100 T25,130"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
          />
          <circle cx="25" cy="75" r="2" fill="currentColor" opacity="0.6" />
          <circle cx="25" cy="125" r="2" fill="currentColor" opacity="0.6" />
        </svg>
      </div>

      <div className={styles.rightBar}>
        <svg
          viewBox="0 0 50 200"
          className={styles.sideBarSvg}
          preserveAspectRatio="xMidYMid meet"
        >
          <path
            d="M25,0 L25,60"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.4"
          />
          <path
            d="M25,140 L25,200"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.4"
          />
          <circle
            cx="25"
            cy="100"
            r="8"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="25" cy="100" r="4" fill="currentColor" />
          <path
            d="M25,70 Q35,85 25,100 T25,130"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
          />
          <circle cx="25" cy="75" r="2" fill="currentColor" opacity="0.6" />
          <circle cx="25" cy="125" r="2" fill="currentColor" opacity="0.6" />
        </svg>
      </div>

      {/* Inner Content */}
      <div className={styles.innerFrame}>
        <div className={styles.content}>{children}</div>
      </div>
    </div>
  );
}
