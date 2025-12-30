import Image from 'next/image'
import Link from 'next/link'
import styles from './ProjectCard.module.css'

export default function ProjectCard({
  slug,
  title,
  category,
  image,
  size = 'medium',
}) {
  return (
    <Link href={`/projects/${slug}`} className={`${styles.card} ${styles[size]}`}>
      <div className={styles.imageWrapper}>
        <Image
          src={image}
          alt={title}
          fill
          sizes={
            size === 'large'
              ? '(max-width: 768px) 100vw, 60vw'
              : '(max-width: 768px) 100vw, 40vw'
          }
          className={styles.image}
        />
      </div>
      <div className={styles.content}>
        <span className={styles.category}>{category}</span>
        <h3 className={styles.title}>{title}</h3>
      </div>
    </Link>
  )
}