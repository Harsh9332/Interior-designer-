import Hero from './components/Hero'
import FeaturedProjects from './components/FeaturedProjects'
import Philosophy from './components/Philosophy'
import { projects } from './lib/projects'
import Link from 'next/link'
import styles from './page.module.css'

export default function Home() {
  return (
    <>
      <Hero
        image="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920&q=80"
        subtitle="Luxury Interior Design"
        title="Timeless Spaces, Quietly Crafted"
        cta="View Projects"
        ctaLink="/projects"
      />

      <FeaturedProjects projects={projects} />

      <Philosophy />

      <section className={styles.cta}>
        <div className={styles.ctaContainer}>
          <h2 className={styles.ctaTitle}>Ready to Begin?</h2>
          <p className={styles.ctaText}>
            Every exceptional space starts with a conversation.
          </p>
          <Link href="/contact" className="btn">
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  )
}