import React from "react";
import styles from "@/styles/HeroFrame.module.css";

const HeroFrame = ({ children, className = "" }) => {
  return (
    <div className={`${styles.heroFrame} ${className}`}>
      {/* Top Border */}
      <div className={styles.topBorder}>
        <svg viewBox="0 0 400 60" className={styles.borderSvg}>
          <path d="M50,30 Q100,10 150,30 T250,30 T350,30" stroke="#b08d57" strokeWidth="2" fill="none"/>
          <circle cx="200" cy="30" r="8" fill="#b08d57"/>
          <path d="M190,30 L210,30 M200,20 L200,40" stroke="#b08d57" strokeWidth="2"/>
          <circle cx="100" cy="30" r="4" fill="#d4af37"/>
          <circle cx="300" cy="30" r="4" fill="#d4af37"/>
        </svg>
      </div>

      {/* Left Border */}
      <div className={styles.leftBorder}>
        <svg viewBox="0 0 60 400" className={styles.borderSvg}>
          <path d="M30,50 Q10,100 30,150 T30,250 T30,350" stroke="#b08d57" strokeWidth="2" fill="none"/>
          <circle cx="30" cy="200" r="6" fill="#b08d57"/>
        </svg>
      </div>

      {/* Right Border */}
      <div className={styles.rightBorder}>
        <svg viewBox="0 0 60 400" className={styles.borderSvg}>
          <path d="M30,50 Q50,100 30,150 T30,250 T30,350" stroke="#b08d57" strokeWidth="2" fill="none"/>
          <circle cx="30" cy="200" r="6" fill="#b08d57"/>
        </svg>
      </div>

      {/* Bottom Border */}
      <div className={styles.bottomBorder}>
        <svg viewBox="0 0 400 60" className={styles.borderSvg}>
          <path d="M50,30 Q100,50 150,30 T250,30 T350,30" stroke="#b08d57" strokeWidth="2" fill="none"/>
          <circle cx="200" cy="30" r="8" fill="#b08d57"/>
          <circle cx="100" cy="30" r="4" fill="#d4af37"/>
          <circle cx="300" cy="30" r="4" fill="#d4af37"/>
        </svg>
      </div>

      {/* Corner Decorations */}
      <div className={styles.cornerTL}>
        <svg viewBox="0 0 80 80" className={styles.cornerSvg}>
          <path d="M20,60 Q20,20 60,20" stroke="#b08d57" strokeWidth="3" fill="none"/>
          <circle cx="40" cy="40" r="6" fill="#d4af37"/>
        </svg>
      </div>
      <div className={styles.cornerTR}>
        <svg viewBox="0 0 80 80" className={styles.cornerSvg}>
          <path d="M60,60 Q60,20 20,20" stroke="#b08d57" strokeWidth="3" fill="none"/>
          <circle cx="40" cy="40" r="6" fill="#d4af37"/>
        </svg>
      </div>
      <div className={styles.cornerBL}>
        <svg viewBox="0 0 80 80" className={styles.cornerSvg}>
          <path d="M20,20 Q20,60 60,60" stroke="#b08d57" strokeWidth="3" fill="none"/>
          <circle cx="40" cy="40" r="6" fill="#d4af37"/>
        </svg>
      </div>
      <div className={styles.cornerBR}>
        <svg viewBox="0 0 80 80" className={styles.cornerSvg}>
          <path d="M60,20 Q60,60 20,60" stroke="#b08d57" strokeWidth="3" fill="none"/>
          <circle cx="40" cy="40" r="6" fill="#d4af37"/>
        </svg>
      </div>

      {/* Content */}
      <div className={styles.content}>{children}</div>
    </div>
  );
};

export default HeroFrame;