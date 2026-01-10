import Link from "next/link";
import Image from "next/image";
import styles from "@/styles/JournalCard.module.css";

export default function JournalCard({ article, featured = false }) {
  return (
    <article className={`${styles.card} ${featured ? styles.featured : ""}`}>
      <div className={styles.cardInner}>
        {/* Image Section */}
        <Link href={`/journal/${article.slug}`} className={styles.imageWrapper}>
          <div className={styles.imageContainer}>
            <Image
              src={article.image}
              alt={article.title}
              fill
              sizes={
                featured
                  ? "(max-width: 768px) 100vw, 50vw"
                  : "(max-width: 768px) 100vw, 33vw"
              }
              style={{ objectFit: "cover" }}
              quality={85}
            />
          </div>

          {/* Image Overlay */}
          <div className={styles.imageOverlay}>
            <div className={styles.overlayIcon}>
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
              </svg>
            </div>
          </div>

          {/* Category Badge */}
          <div className={styles.categoryBadge}>
            <span>{article.category}</span>
          </div>

          {/* Decorative Frame */}
          <div className={styles.imageFrame}>
            <div className={styles.frameCorner} data-corner="tl" />
            <div className={styles.frameCorner} data-corner="tr" />
            <div className={styles.frameCorner} data-corner="bl" />
            <div className={styles.frameCorner} data-corner="br" />
          </div>
        </Link>

        {/* Content Section */}
        <div className={styles.content}>
          <div className={styles.contentInner}>
            {/* Meta Information */}
            <div className={styles.meta}>
              <span className={styles.date}>
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z" />
                </svg>
                {article.date}
              </span>
              {article.readTime && (
                <>
                  <span className={styles.metaDot}>•</span>
                  <span className={styles.readTime}>
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z" />
                      <path d="M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
                    </svg>
                    {article.readTime}
                  </span>
                </>
              )}
            </div>

            {/* Title */}
            <Link
              href={`/journal/${article.slug}`}
              className={styles.titleLink}
            >
              <h3 className={styles.title}>{article.title}</h3>
            </Link>

            {/* Title Divider */}
            <div className={styles.titleDivider}>
              <svg viewBox="0 0 80 4" fill="none">
                <path
                  d="M0 2 L80 2"
                  stroke="#b08d57"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Excerpt */}
            <p className={styles.excerpt}>{article.excerpt}</p>

            {/* Read More Link */}
            <Link href={`/journal/${article.slug}`} className={styles.readMore}>
              <span>Read Full Article</span>
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
