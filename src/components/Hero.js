import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import styles from "@/styles/Hero.module.css";

// Local Interior Design Images
const heroImages = [
  "/images/LIVING ROOM CAM 01 .jpg",
  "/images/MASTER BEDROOM CAM 01.jpg",
  "/images/KITCHEN VIEW 01.jpg",
  "/images/MASTER BEDROOM 1.jpg",
  "/images/DAUGHTER BEDROOM CAM 01.jpg",
  "/images/SONS BEDROOM CAM 01.jpg",
  "/images/PARENTS BEDROOM .jpg",
  "/images/MASTER BATHROOM 001.jpg",
];

export default function Hero({
  title,
  subtitle,
  showButton = false,
  buttonText = "Discover More",
  buttonLink = "/about",
  backgroundImage = null,
  autoplay = true,
}) {
  const [currentImage, setCurrentImage] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (!backgroundImage && autoplay) {
      const interval = setInterval(() => {
        setIsAnimating(true);
        setTimeout(() => {
          setCurrentImage((prev) => (prev + 1) % heroImages.length);
          setIsAnimating(false);
        }, 600);
      }, 5000);

      return () => clearInterval(interval);
    }
  }, [backgroundImage, autoplay]);

  const handleDotClick = (index) => {
    if (index !== currentImage) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentImage(index);
        setIsAnimating(false);
      }, 600);
    }
  };

  const displayImages = backgroundImage ? [backgroundImage] : heroImages;

  return (
    <section className={styles.hero}>
      {/* Background Slideshow */}
      <div className={styles.heroBackground}>
        {displayImages.map((image, index) => (
          <div
            key={index}
            className={`${styles.slide} ${
              index === currentImage ? styles.active : ""
            } ${isAnimating ? styles.animating : ""}`}
          >
            <Image
              src={image}
              alt={`${title} - Slide ${index + 1}`}
              fill
              sizes="100vw"
              style={{ objectFit: "cover" }}
              priority={index === 0}
              quality={90}
            />
          </div>
        ))}

        {/* Overlay Gradients */}
        <div className={styles.overlayPrimary} />
        <div className={styles.overlayPattern} />
        <div className={styles.overlayVignette} />
      </div>

      {/* Decorative Corner Frames */}
      <div className={styles.decorativeCorners}>
        <div className={styles.corner} data-corner="tl" />
        <div className={styles.corner} data-corner="tr" />
        <div className={styles.corner} data-corner="bl" />
        <div className={styles.corner} data-corner="br" />
      </div>

      {/* Main Content */}
      <div className={styles.heroContent}>
        <div className={styles.contentInner}>
          {/* Top Ornament */}
          <div className={styles.ornamentTop}>
            <svg viewBox="0 0 200 40" fill="none">
              <path
                d="M10 20 Q 30 5, 50 20 T 90 20 M110 20 Q 130 5, 150 20 T 190 20"
                stroke="#d4af37"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="100" cy="20" r="3" fill="#d4af37" />
            </svg>
          </div>

          {/* Label */}
          <span className={styles.label}>Luxury Interior Design</span>

          {/* Title */}
          <h1 className={styles.title}>{title}</h1>

          {/* Title Divider */}
          <div className={styles.titleDivider}>
            <svg viewBox="0 0 150 10" fill="none">
              <path
                d="M0 5 Q 37.5 0, 75 5 T 150 5"
                stroke="white"
                strokeWidth="2"
              />
            </svg>
          </div>

          {/* Subtitle */}
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}

          {/* Button */}
          {showButton && (
            <Link href={buttonLink} className={styles.button}>
              <span className={styles.buttonText}>{buttonText}</span>
              <svg
                className={styles.buttonArrow}
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
              </svg>
            </Link>
          )}

          {/* Bottom Ornament */}
          <div className={styles.ornamentBottom}>
            <svg viewBox="0 0 100 20" fill="none">
              <path
                d="M10 10 L30 10 M35 5 L40 10 L35 15 M45 10 L65 10"
                stroke="#d4af37"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Slider Controls - Only show if no custom background */}
      {!backgroundImage && displayImages.length > 1 && (
        <div className={styles.sliderControls}>
          <div className={styles.sliderDots}>
            {displayImages.map((_, index) => (
              <button
                key={index}
                className={`${styles.dot} ${
                  index === currentImage ? styles.activeDot : ""
                }`}
                onClick={() => handleDotClick(index)}
                aria-label={`Go to slide ${index + 1}`}
              >
                <span className={styles.dotInner} />
              </button>
            ))}
          </div>


        </div>
      )}

      {/* Scroll Indicator */}
      <div className={styles.scrollIndicator}>
        <div className={styles.scrollMouse}>
          <div className={styles.scrollWheel} />
        </div>
        <span className={styles.scrollText}>Scroll to Explore</span>
      </div>

      {/* Floating Particles */}
      <div className={styles.floatingParticles}>
        <div
          className={styles.particle}
          style={{ top: "20%", left: "10%", animationDelay: "0s" }}
        />
        <div
          className={styles.particle}
          style={{ top: "40%", right: "15%", animationDelay: "2s" }}
        />
        <div
          className={styles.particle}
          style={{ bottom: "30%", left: "20%", animationDelay: "4s" }}
        />
        <div
          className={styles.particle}
          style={{ top: "60%", right: "25%", animationDelay: "1s" }}
        />
        <div
          className={styles.particle}
          style={{ bottom: "20%", right: "30%", animationDelay: "3s" }}
        />
      </div>
    </section>
  );
}
