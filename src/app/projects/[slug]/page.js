import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { projects, getProjectBySlug } from '../../lib/projects'
import styles from './page.module.css'

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) return {}

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: [{ url: project.image }],
    },
  }
}

export default async function ProjectPage({ params }) {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  return (
    <article className={styles.article}>
      {/* Hero Image */}
      <div className={styles.hero}>
        <Image
          src={project.image}
          alt={project.title}
          fill
          priority
          quality={85}
          sizes="100vw"
          className={styles.heroImage}
        />
      </div>

      {/* Project Info */}
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <span className="eyebrow">{project.category}</span>
          <h1 className={styles.title}>{project.title}</h1>
          <div className="divider divider--center"></div>
          <p className={styles.description}>{project.description}</p>
        </div>

        <div className={styles.meta}>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>Location</span>
            <span className={styles.metaValue}>{project.location}</span>
          </div>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>Year</span>
            <span className={styles.metaValue}>{project.year}</span>
          </div>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>Area</span>
            <span className={styles.metaValue}>{project.area}</span>
          </div>
        </div>
      </header>

      {/* Gallery */}
      <div className={styles.gallery}>
        {project.images.slice(1).map((image, index) => (
          <div
            key={index}
            className={`${styles.galleryItem} ${
              index % 3 === 0 ? styles.full : ''
            }`}
          >
            <Image
              src={image}
              alt={`${project.title} - Image ${index + 2}`}
              fill
              quality={80}
              sizes={index % 3 === 0 ? '100vw' : '50vw'}
              className={styles.galleryImage}
            />
          </div>
        ))}
      </div>

      {/* Navigation */}
      <nav className={styles.nav}>
        <Link href="/projects" className="text-link">
          ← Back to Projects
        </Link>
      </nav>
    </article>
  )
}