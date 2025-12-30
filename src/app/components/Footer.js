import Link from 'next/link'
import styles from './Footer.module.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Link href="/" className={styles.logo}>
              Eleganti
            </Link>
            <p className={styles.tagline}>
              Crafting timeless spaces<br />
              with quiet elegance
            </p>
          </div>

          <div className={styles.links}>
            <div className={styles.column}>
              <h4 className={styles.columnTitle}>Explore</h4>
              <nav className={styles.nav}>
                <Link href="/projects">Projects</Link>
                <Link href="/about">About</Link>
                <Link href="/services">Services</Link>
                <Link href="/contact">Contact</Link>
              </nav>
            </div>

            <div className={styles.column}>
              <h4 className={styles.columnTitle}>Connect</h4>
              <nav className={styles.nav}>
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

            <div className={styles.column}>
              <h4 className={styles.columnTitle}>Studio</h4>
              <address className={styles.address}>
                123 Design District<br />
                Mumbai, Maharashtra<br />
                India 400001
              </address>
              <a href="mailto:hello@eleganti.in" className={styles.email}>
                hello@eleganti.in
              </a>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {currentYear} Eleganti. All rights reserved.
          </p>
          <div className={styles.legal}>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}