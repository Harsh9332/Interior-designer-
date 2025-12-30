import ContactForm from '../components/ContactForm'
import styles from './page.module.css'

export const metadata = {
  title: 'Contact',
  description: 'Get in touch with Eleganti to discuss your interior design project. We\'d love to hear from you.',
}

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.content}>
          <header className={styles.header}>
            <span className="eyebrow">Get in Touch</span>
            <h1 className={styles.title}>Let's Talk</h1>
            <p className={styles.intro}>
              Every exceptional space begins with a conversation. 
              Tell us about your vision, and let's explore what's possible.
            </p>
          </header>

          <ContactForm />
        </div>

        <aside className={styles.info}>
          <div className={styles.infoBlock}>
            <h3 className={styles.infoTitle}>Studio</h3>
            <address className={styles.address}>
              123 Design District<br />
              Lower Parel<br />
              Mumbai, Maharashtra<br />
              India 400013
            </address>
          </div>

          <div className={styles.infoBlock}>
            <h3 className={styles.infoTitle}>Contact</h3>
            <p>
              <a href="mailto:hello@eleganti.in">hello@eleganti.in</a>
            </p>
            <p>
              <a href="tel:+912212345678">+91 22 1234 5678</a>
            </p>
          </div>

          <div className={styles.infoBlock}>
            <h3 className={styles.infoTitle}>Hours</h3>
            <p>Monday — Friday<br />10:00 — 18:00</p>
          </div>

          <div className={styles.infoBlock}>
            <h3 className={styles.infoTitle}>Follow</h3>
            <nav className={styles.social}>
              <a
                href="https://instagram.com/eleganti"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
              <a
                href="https://pinterest.com/eleganti"
                target="_blank"
                rel="noopener noreferrer"
              >
                Pinterest
              </a>
              <a
                href="https://linkedin.com/company/eleganti"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </nav>
          </div>
        </aside>
      </div>
    </div>
  )
}