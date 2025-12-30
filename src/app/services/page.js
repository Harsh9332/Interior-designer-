import ServiceCard from '../components/ServiceCard'
import { services } from '../lib/projects'
import Link from 'next/link'
import styles from './page.module.css'

export const metadata = {
  title: 'Services',
  description: 'Explore our range of interior design services including residential, commercial, turnkey solutions, and expert consultation.',
}

export default function ServicesPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <span className="eyebrow">What We Do</span>
        <h1 className={styles.title}>Our Services</h1>
        <p className={styles.intro}>
          From initial concept to final styling, we offer a complete range 
          of design services tailored to your vision and lifestyle.
        </p>
      </header>

      <section className={styles.services}>
        {services.map((service) => (
          <ServiceCard key={service.number} {...service} />
        ))}
      </section>

      <section className={styles.process}>
        <h2 className={styles.processTitle}>Our Process</h2>
        <div className={styles.processGrid}>
          <div className={styles.processStep}>
            <span className={styles.stepNumber}>01</span>
            <h3 className={styles.stepTitle}>Discovery</h3>
            <p className={styles.stepText}>
              We begin by understanding your lifestyle, aspirations, and 
              how you inhabit your spaces.
            </p>
          </div>
          <div className={styles.processStep}>
            <span className={styles.stepNumber}>02</span>
            <h3 className={styles.stepTitle}>Concept</h3>
            <p className={styles.stepText}>
              Ideas take shape through mood boards, sketches, and 
              material explorations.
            </p>
          </div>
          <div className={styles.processStep}>
            <span className={styles.stepNumber}>03</span>
            <h3 className={styles.stepTitle}>Design</h3>
            <p className={styles.stepText}>
              Detailed drawings, specifications, and visualizations 
              bring the vision to life.
            </p>
          </div>
          <div className={styles.processStep}>
            <span className={styles.stepNumber}>04</span>
            <h3 className={styles.stepTitle}>Realization</h3>
            <p className={styles.stepText}>
              Meticulous project management ensures flawless execution 
              of every detail.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.cta}>
        <h2 className={styles.ctaTitle}>Let's Create Together</h2>
        <p className={styles.ctaText}>
          Ready to transform your space? We'd love to hear about your project.
        </p>
        <Link href="/contact" className="btn">
          Start a Conversation
        </Link>
      </section>
    </div>
  )
}