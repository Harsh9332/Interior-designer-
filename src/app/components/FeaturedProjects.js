import ProjectCard from './ProjectCard'
import Link from 'next/link'
import styles from './FeaturedProjects.module.css'

export default function FeaturedProjects({ projects }) {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className="eyebrow">Selected Work</span>
          <h2 className={styles.title}>Featured Projects</h2>
        </div>

        <div className={styles.grid}>
          {projects.slice(0, 4).map((project, index) => (
            <div
              key={project.slug}
              className={`${styles.item} ${
                index === 0 ? styles.large : ''
              } ${index === 3 ? styles.offset : ''}`}
            >
              <ProjectCard
                {...project}
                size={index === 0 ? 'large' : 'medium'}
              />
            </div>
          ))}
        </div>

        <div className={styles.footer}>
          <Link href="/projects" className="text-link">
            View All Projects
          </Link>
        </div>
      </div>
    </section>
  )
}