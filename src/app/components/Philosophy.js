import styles from './Philosophy.module.css'

export default function Philosophy() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.content}>
          <span className="eyebrow">Our Philosophy</span>
          <h2 className={styles.title}>
            Design should feel effortless—<br />
            a quiet backdrop to life's moments.
          </h2>
          <div className="divider divider--center"></div>
          <p className={styles.text}>
            We believe in restraint, in the power of negative space, 
            and in materials that age with grace. Each project is a 
            dialogue between form and function, where every element 
            serves a purpose and nothing is superfluous.
          </p>
        </div>
      </div>
    </section>
  )
}