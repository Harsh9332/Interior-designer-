import Image from 'next/image'
import styles from './page.module.css'

export const metadata = {
  title: 'About',
  description: 'Learn about Eleganti\'s philosophy, approach, and the team behind our award-winning interior design studio.',
}

export default function AboutPage() {
  return (
    <div className={styles.page}>
      {/* Philosophy Section */}
      <section className={styles.philosophy}>
        <div className={styles.philosophyContent}>
          <span className="eyebrow">Our Philosophy</span>
          <h1 className={styles.title}>
            We create spaces that<br />
            speak in whispers,<br />
            not shouts.
          </h1>
          <div className="divider"></div>
          <p className={styles.text}>
            At Eleganti, we believe exceptional design is measured not by 
            what is added, but by what is essential. Our work is guided by 
            restraint, materiality, and an unwavering respect for the way 
            light moves through a room.
          </p>
          <p className={styles.text}>
            Each project begins with listening—to the space, to the client, 
            to the context. We don't impose style; we reveal it, crafting 
            environments that feel both inevitable and deeply personal.
          </p>
        </div>
      </section>

      {/* Image Break */}
      <div className={styles.imageBreak}>
        <Image
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80"
          alt="Eleganti Studio"
          fill
          quality={85}
          sizes="100vw"
          className={styles.breakImage}
        />
      </div>

      {/* Founder Section */}
      <section className={styles.founder}>
        <div className={styles.founderImage}>
          <Image
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80"
            alt="Founder Portrait"
            fill
            quality={80}
            sizes="(max-width: 768px) 100vw, 40vw"
          />
        </div>
        <div className={styles.founderContent}>
          <span className="eyebrow">Founder & Principal</span>
          <h2 className={styles.founderName}>Priya Sharma</h2>
          <p className={styles.founderBio}>
            With over two decades of experience, Priya has established 
            Eleganti as a leading voice in contemporary Indian design. 
            Her work seamlessly bridges Eastern sensibilities with 
            Western minimalism.
          </p>
          <p className={styles.founderBio}>
            A graduate of the National Institute of Design and the 
            Architectural Association in London, Priya's projects have 
            been featured in Architectural Digest, Elle Decor, and 
            Wallpaper*.
          </p>
        </div>
      </section>

      {/* Values Section */}
      <section className={styles.values}>
        <div className={styles.valuesGrid}>
          <div className={styles.value}>
            <h3 className={styles.valueTitle}>Restraint</h3>
            <p className={styles.valueText}>
              We believe in the power of less. Every element earns its 
              place through purpose and beauty.
            </p>
          </div>
          <div className={styles.value}>
            <h3 className={styles.valueTitle}>Materiality</h3>
            <p className={styles.valueText}>
              Natural materials, honest construction, and finishes that 
              age with grace and character.
            </p>
          </div>
          <div className={styles.value}>
            <h3 className={styles.valueTitle}>Timelessness</h3>
            <p className={styles.valueText}>
              We design for decades, not trends. Our spaces grow more 
              beautiful with time.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}