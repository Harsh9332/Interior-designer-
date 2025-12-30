import Link from "next/link";
import Image from "next/image";
import styles from "@/styles/Hero.module.css";

export default function Hero({
  title,
  subtitle,
  backgroundImage,
  showButton = false,
  buttonText = "Learn More",
  buttonLink = "/about",
}) {
  return (
    <section className={styles.hero}>
      <div className={styles.heroBackground}>
        <Image
          src={backgroundImage}
          alt={title}
          fill
          style={{ objectFit: "cover" }}
          priority
        />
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
      <div className={styles.scrollIndicator}>
        <span>Scroll</span>
        <div className={styles.scrollLine}></div>
      </div>
    </section>
  );
}
