import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import styles from "@/styles/Hero.module.css";

const heroImages = [
  "/images/hero-home.jpg",
  "/images/hero-about.jpg",
  "/images/hero-services.jpg",
  "/images/hero-portfolio.jpg",
  "/images/hero-contact.jpg",
  "/images/hero-journal.jpg",
  "/images/portfolio-1.jpg",
  "/images/portfolio-2.jpg"
];

export default function Hero({
  title,
  subtitle,
  showButton = false,
  buttonText = "Learn More",
  buttonLink = "/about",
}) {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className={styles.hero}>
      <div className={styles.heroBackground}>
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`${styles.slide} ${index === currentImage ? styles.active : ''}`}
          >
            <Image
              src={image}
              alt={`${title} ${index + 1}`}
              fill
              style={{ objectFit: "cover" }}
              priority={index === 0}
            />
          </div>
        ))}
        <div className={styles.overlay}></div>
      </div>
      <div className={styles.heroContent}>
        <h1 className={styles.title}>{title}</h1>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        {showButton && (
          <Link href={buttonLink} className={styles.button}>
            {buttonText}
          </Link>
        )}
      </div>
      <div className={styles.sliderDots}>
        {heroImages.map((_, index) => (
          <button
            key={index}
            className={`${styles.dot} ${index === currentImage ? styles.activeDot : ''}`}
            onClick={() => setCurrentImage(index)}
          />
        ))}
      </div>
      <div className={styles.scrollIndicator}>
        <span>Scroll</span>
        <div className={styles.scrollLine}></div>
      </div>
    </section>
  );
}
