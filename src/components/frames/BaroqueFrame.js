// components/frames/BaroqueFrame.jsx
import styles from "@/styles/frames/BaroqueFrame.module.css";

export default function BaroqueFrame({
  children,
  variant = "gold",
  elaborate = true,
}) {
  return (
    <div className={`${styles.frame} ${styles[variant]}`}>
      {/* Corner Flourishes */}
      <div className={`${styles.flourish} ${styles.topLeft}`}>
        <svg viewBox="0 0 120 120">
          {/* Main Curve */}
          <path
            d="M10,110 Q10,10 110,10"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          />

          {/* Inner Curves */}
          <path
            d="M20,105 Q20,20 105,20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            opacity="0.7"
          />
          <path
            d="M30,100 Q30,30 100,30"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            opacity="0.5"
          />

          {/* Swirls */}
          <path
            d="M40,80 Q50,70 60,80 T80,80"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="60" cy="80" r="5" fill="currentColor" />
          <circle cx="40" cy="80" r="3" fill="currentColor" opacity="0.7" />
          <circle cx="80" cy="80" r="3" fill="currentColor" opacity="0.7" />

          {/* Leaf Details */}
          <path
            d="M50,60 Q45,55 50,50"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M70,40 Q65,35 70,30"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      <div className={`${styles.flourish} ${styles.topRight}`}>
        <svg viewBox="0 0 120 120">
          <path
            d="M110,110 Q110,10 10,10"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          />
          <path
            d="M100,105 Q100,20 15,20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            opacity="0.7"
          />
          <path
            d="M90,100 Q90,30 20,30"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            opacity="0.5"
          />
          <path
            d="M80,80 Q70,70 60,80 T40,80"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="60" cy="80" r="5" fill="currentColor" />
          <circle cx="40" cy="80" r="3" fill="currentColor" opacity="0.7" />
          <circle cx="80" cy="80" r="3" fill="currentColor" opacity="0.7" />
          <path
            d="M70,60 Q75,55 70,50"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M50,40 Q55,35 50,30"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      <div className={`${styles.flourish} ${styles.bottomLeft}`}>
        <svg viewBox="0 0 120 120">
          <path
            d="M10,10 Q10,110 110,110"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          />
          <path
            d="M20,15 Q20,100 105,100"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            opacity="0.7"
          />
          <path
            d="M30,20 Q30,90 100,90"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            opacity="0.5"
          />
          <path
            d="M40,40 Q50,50 60,40 T80,40"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="60" cy="40" r="5" fill="currentColor" />
          <circle cx="40" cy="40" r="3" fill="currentColor" opacity="0.7" />
          <circle cx="80" cy="40" r="3" fill="currentColor" opacity="0.7" />
          <path
            d="M50,60 Q45,65 50,70"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M70,80 Q65,85 70,90"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      <div className={`${styles.flourish} ${styles.bottomRight}`}>
        <svg viewBox="0 0 120 120">
          <path
            d="M110,10 Q110,110 10,110"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          />
          <path
            d="M100,15 Q100,100 15,100"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            opacity="0.7"
          />
          <path
            d="M90,20 Q90,90 20,90"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            opacity="0.5"
          />
          <path
            d="M80,40 Q70,50 60,40 T40,40"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="60" cy="40" r="5" fill="currentColor" />
          <circle cx="40" cy="40" r="3" fill="currentColor" opacity="0.7" />
          <circle cx="80" cy="40" r="3" fill="currentColor" opacity="0.7" />
          <path
            d="M70,60 Q75,65 70,70"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M50,80 Q55,85 50,90"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      {elaborate && (
        <>
          {/* Side Ornaments */}
          <div className={styles.sideOrnament}>
            <svg viewBox="0 0 40 300" className={styles.leftOrnament}>
              <path
                d="M20,0 Q10,50 20,100 Q30,150 20,200 Q10,250 20,300"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              {[50, 150, 250].map((y) => (
                <g key={y}>
                  <circle cx="20" cy={y} r="6" fill="currentColor" />
                  <circle
                    cx="20"
                    cy={y - 20}
                    r="3"
                    fill="currentColor"
                    opacity="0.6"
                  />
                  <circle
                    cx="20"
                    cy={y + 20}
                    r="3"
                    fill="currentColor"
                    opacity="0.6"
                  />
                </g>
              ))}
            </svg>

            <svg viewBox="0 0 40 300" className={styles.rightOrnament}>
              <path
                d="M20,0 Q30,50 20,100 Q10,150 20,200 Q30,250 20,300"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              {[50, 150, 250].map((y) => (
                <g key={y}>
                  <circle cx="20" cy={y} r="6" fill="currentColor" />
                  <circle
                    cx="20"
                    cy={y - 20}
                    r="3"
                    fill="currentColor"
                    opacity="0.6"
                  />
                  <circle
                    cx="20"
                    cy={y + 20}
                    r="3"
                    fill="currentColor"
                    opacity="0.6"
                  />
                </g>
              ))}
            </svg>
          </div>

          {/* Center Top Ornament */}
          <div className={styles.centerTop}>
            <svg viewBox="0 0 200 60">
              <path
                d="M0,30 Q50,10 100,30 T200,30"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              <circle cx="100" cy="30" r="8" fill="currentColor" />
              <circle cx="50" cy="20" r="5" fill="currentColor" opacity="0.7" />
              <circle
                cx="150"
                cy="20"
                r="5"
                fill="currentColor"
                opacity="0.7"
              />
              <path
                d="M90,30 L100,20 L110,30"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
          </div>

          {/* Center Bottom Ornament */}
          <div className={styles.centerBottom}>
            <svg viewBox="0 0 200 60">
              <path
                d="M0,30 Q50,50 100,30 T200,30"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              <circle cx="100" cy="30" r="8" fill="currentColor" />
              <circle cx="50" cy="40" r="5" fill="currentColor" opacity="0.7" />
              <circle
                cx="150"
                cy="40"
                r="5"
                fill="currentColor"
                opacity="0.7"
              />
              <path
                d="M90,30 L100,40 L110,30"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
          </div>
        </>
      )}

      {/* Content */}
      <div className={styles.content}>{children}</div>

      {/* Inner Border */}
      <div className={styles.innerBorder} />
    </div>
  );
}
