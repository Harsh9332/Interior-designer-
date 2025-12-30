import Link from "next/link";
import Image from "next/image";
import styles from "@/styles/JournalCard.module.css";

export default function JournalCard({ article, featured = false }) {
  return (
    <article className={`${styles.card} ${featured ? styles.featured : ""}`}>
      <Link href={`/journal/${article.slug}`} className={styles.imageWrapper}>
        <Image
          src={article.image}
          alt={article.title}
          fill
          style={{ objectFit: "cover" }}
        />
      </Link>
      <div className={styles.content}>
        <div className={styles.meta}>
          <span className={styles.category}>{article.category}</span>
          <span className={styles.date}>{article.date}</span>
        </div>
        <Link href={`/journal/${article.slug}`}>
          <h3 className={styles.title}>{article.title}</h3>
        </Link>
        <p className={styles.excerpt}>{article.excerpt}</p>
        <Link href={`/journal/${article.slug}`} className={styles.readMore}>
          Read More
          <span className={styles.arrow}>→</span>
        </Link>
      </div>
    </article>
  );
}
