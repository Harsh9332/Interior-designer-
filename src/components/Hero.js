import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import styles from "@/styles/Hero.module.css";

// Local Interior Design Images with titles and subtitles
const heroImages = [
  {
    src: "/images/LIVING ROOM CAM 01 .jpg",
    title: "Living Room Design",
    subtitle: "Elegant living spaces that inspire",
  },
  {
    src: "/images/MASTER BEDROOM CAM 01.jpg",
    title: "Master Bedroom Suite",
    subtitle: "Luxurious bedrooms for perfect rest",
  },
  {
    src: "/images/KITCHEN VIEW 01.jpg",
    title: "Modern Kitchen Design",
    subtitle: "Modern kitchens for culinary excellence",
  },
  {
    src: "/images/MASTER BEDROOM 1.jpg",
    title: "Luxury Bedroom",
    subtitle: "Sophisticated design meets comfort",
  },
  {
    src: "/images/DAUGHTER BEDROOM CAM 01.jpg",
    title: "Daughter's Bedroom",
    subtitle: "Youthful spaces with timeless appeal",
  },
  {
    src: "/images/SONS BEDROOM CAM 01.jpg",
    title: "Son's Bedroom",
    subtitle: "Creative environments for growing minds",
  },
  {
    src: "/images/PARENTS BEDROOM .jpg",
    title: "Parents Bedroom",
    subtitle: "Serene retreats for ultimate relaxation",
  },
  {
    src: "/images/MASTER BATHROOM 001.jpg",
    title: "Master Bathroom",
    subtitle: "Spa-like bathrooms for daily luxury",
  },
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
  useEffect(() => {
    if (!backgroundImage && autoplay) {
      const interval = setInterval(() => {
        setCurrentImage((prev) => (prev + 1) % heroImages.length);
      }, 5000);

      return () => clearInterval(interval);
    }
  }, [backgroundImage, autoplay]);

  const handleDotClick = (index) => {
    setCurrentImage(index);
  };

  const displayImages = backgroundImage
    ? [{ src: backgroundImage, title, subtitle }]
    : heroImages;
  const currentTitle = displayImages[currentImage]?.title || title;
  const currentSubtitle = displayImages[currentImage]?.subtitle || subtitle;

  return (
    <section className={styles.hero}>
      {/* Background Slideshow */}
      <div className={styles.heroBackground}>
        {displayImages.map((imageData, index) => (
          <div
            key={index}
            className={`${styles.slide} ${
              index === currentImage ? styles.active : ""
            }`}
          >
            <Image
              src={imageData.src}
              alt={`${currentTitle} - Slide ${index + 1}`}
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

      {/* Main Content - Left Bottom */}
      <div className={styles.heroContentLeft}>
        <div className={styles.contentInner}>
          {/* Dynamic Title */}
          <h1 className={styles.title}>{currentTitle}</h1>

          {/* Dynamic Subtitle */}
          {currentSubtitle && (
            <p className={styles.subtitle}>{currentSubtitle}</p>
          )}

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
    </section>
  );
}
