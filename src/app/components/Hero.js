import Image from 'next/image'
import Link from 'next/link'
import styles from './Hero.module.css'

export default function Hero({
  image,
  title,
  subtitle,
  cta,
  ctaLink = '/projects',
  overlay = true,
  fullHeight = true,
}) {
  return (
    <section className={`${styles.hero} ${fullHeight ? styles.fullHeight : ''}`}>
      <div className={styles.imageWrapper}>
        <Image
          src={image}
          alt={title || 'Eleganti Interior Design'}
          fill
          priority
          quality={85}
          sizes="100vw"
          className={styles.image}
        />
        {overlay && <div className={styles.overlay}></div>}
      </div>

      <div className={styles.content}>
        {subtitle && (
          <span className={`${styles.subtitle} fade-in`}>{subtitle}</span>
        )}
        {title && (
          <h1 className={`${styles.title} fade-in fade-in-delay-1`}>{title}</h1>
        )}
        {cta && (
          <Link
            href={ctaLink}
            className={`${styles.cta} text-link fade-in fade-in-delay-2`}
          >
            {cta}
          </Link>
        )}
      </div>

      <div className={styles.scrollIndicator}>
        <span className={styles.scrollText}>Scroll</span>
        <div className={styles.scrollLine}></div>
      </div>
    </section>
  )
}