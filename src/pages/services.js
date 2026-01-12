import { useState } from "react";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import OrnamentalFrame from "@/components/frames/OrnamentalFrame";
import styles from "@/styles/Services.module.css";

// Local Interior Design Background Images
const LUXURY_IMAGES = {
  heroServices: "/images/LIVING ROOM CAM 01 .jpg",
  introBg: "/images/bg/download.jpg",
  processBg: "/images/bg/download (1).jpg",
  feesBg: "/images/WhatsApp Image 2026-01-08 at 9.54.14 AM.jpeg",
};

// Services Data with Local Images
const services = [
  {
    id: 1,
    title: "Interior Design",
    description:
      "Our comprehensive interior design service covers every aspect of creating beautiful, functional spaces. From initial concept development through to installation, we manage every detail with care and precision.",
    features: [
      "Concept Development",
      "Space Planning",
      "Material & Finish Selection",
      "Custom Furniture Design",
      "Lighting Design",
      "Art & Accessory Curation",
    ],
    image: "/images/MASTER BEDROOM CAM 01.jpg",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3zm0 2.84l6 5.4V18h-2v-6H8v6H6v-6.76l6-5.4z" />
      </svg>
    ),
  },
  {
    id: 2,
    title: "Architecture",
    description:
      "Our architectural services encompass both new builds and renovation projects. We work closely with clients to create homes that are not only beautiful but also perfectly suited to their lifestyle.",
    features: [
      "New Build Design",
      "Extensions & Renovations",
      "Planning Applications",
      "Building Regulations",
      "Structural Design",
      "Sustainable Solutions",
    ],
    image: "/images/KITCHEN VIEW 01.jpg",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M6.5 10h-2v7h2v-7zm6 0h-2v7h2v-7zm8.5 9H2v2h19v-2zm-2.5-9h-2v7h2v-7zm-7-6.74L16.71 6H6.29l5.21-2.74m0-2.26L2 6v2h19V6l-9.5-5z" />
      </svg>
    ),
  },
  {
    id: 3,
    title: "Project Management",
    description:
      "We provide complete project management services to ensure your project runs smoothly from start to finish. Our experienced team coordinates all aspects of the build and installation process.",
    features: [
      "Contractor Selection",
      "Budget Management",
      "Timeline Coordination",
      "Quality Control",
      "Site Supervision",
      "Final Installation",
    ],
    image: "/images/DAUGHTER BEDROOM CAM 01.jpg",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1s-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
      </svg>
    ),
  },
  {
    id: 4,
    title: "Bespoke Furniture",
    description:
      "We design and commission bespoke furniture pieces that are unique to each project. Working with skilled craftspeople, we create furniture that is both functional and beautiful.",
    features: [
      "Custom Design",
      "Artisan Craftsmanship",
      "Premium Materials",
      "Upholstery Services",
      "Antique Restoration",
      "Worldwide Delivery",
    ],
    image: "/images/SONS BEDROOM CAM 01.jpg",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V7H1v10h22V7h-2v4h-2z" />
      </svg>
    ),
  },
];

// Process Steps
const process = [
  {
    step: "01",
    title: "Initial Consultation",
    description:
      "We begin with an in-depth consultation to understand your vision, lifestyle, and requirements.",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
      </svg>
    ),
  },
  {
    step: "02",
    title: "Concept Development",
    description:
      "Our team develops initial concepts and mood boards to establish the design direction.",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M21 3H3c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H3V5h18v14zM9 8h2v8H9zm4 0h2v8h-2z" />
      </svg>
    ),
  },
  {
    step: "03",
    title: "Design Development",
    description:
      "We refine the design, select materials, and create detailed drawings and specifications.",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
      </svg>
    ),
  },
  {
    step: "04",
    title: "Implementation",
    description:
      "Our project team manages the implementation, ensuring every detail is executed perfectly.",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z" />
      </svg>
    ),
  },
  {
    step: "05",
    title: "Final Installation",
    description:
      "We oversee the final installation and styling, bringing your vision to life.",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5zm-1 14l-4-4 1.41-1.41L11 13.17l6.59-6.59L19 8l-8 8z" />
      </svg>
    ),
  },
];

export default function Services() {
  const [activeService, setActiveService] = useState(null);

  return (
    <>
      <Head>
        <title>Services | Eleganti Luxury Design</title>
        <meta
          name="description"
          content="Comprehensive luxury interior design and architecture services. From concept to completion."
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&display=swap"
          rel="stylesheet"
        />
        <link
          rel="preload"
          href="/fonts/brown-sugar.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </Head>

      <main className={styles.main}>
        {/* Hero Section */}
        <Hero
          title="Our Services"
          subtitle="Comprehensive design solutions for exceptional homes"
          backgroundImage={LUXURY_IMAGES.heroServices}
        />

        {/* Introduction Section */}
        <section className={styles.introduction}>
          <div className={styles.introBg}>
            <Image
              src={LUXURY_IMAGES.introBg}
              alt="Introduction Background"
              fill
              sizes="100vw"
              style={{ objectFit: "cover" }}
              priority
              quality={90}
            />
          </div>
          <div className={styles.introOverlay} />

          <div className={styles.introContainer}>
            <OrnamentalFrame theme="gold">
              <div className={styles.introContent}>
                <span className={styles.label}>What We Offer</span>
                <h2 className={styles.introTitle}>
                  A Complete Design Experience
                </h2>
                <div className={styles.introDivider}>
                  <svg viewBox="0 0 100 10" fill="none">
                    <path
                      d="M0 5 Q 25 0, 50 5 T 100 5"
                      stroke="#b08d57"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
                <p className={styles.introText}>
                  We offer a comprehensive range of services to transform your
                  property into a beautiful, functional home. From initial
                  concept through to final installation, our expert team is with
                  you every step of the way, ensuring excellence in every
                  detail.
                </p>
                <div className={styles.introStats}>
                  <div className={styles.stat}>
                    <span className={styles.statNumber}>4</span>
                    <span className={styles.statLabel}>Core Services</span>
                  </div>
                  <div className={styles.stat}>
                    <span className={styles.statNumber}>5</span>
                    <span className={styles.statLabel}>Stage Process</span>
                  </div>
                  <div className={styles.stat}>
                    <span className={styles.statNumber}>100%</span>
                    <span className={styles.statLabel}>Dedicated</span>
                  </div>
                </div>
              </div>
            </OrnamentalFrame>
          </div>
        </section>

        {/* Services List Section */}
        <section className={styles.servicesList}>
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`${styles.serviceItem} ${
                index % 2 !== 0 ? styles.reverse : ""
              } ${activeService === service.id ? styles.active : ""}`}
              onMouseEnter={() => setActiveService(service.id)}
              onMouseLeave={() => setActiveService(null)}
            >
              <div className={styles.serviceImageWrapper}>
                <div className={styles.serviceImage}>
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    style={{ objectFit: "cover" }}
                    quality={85}
                  />
                </div>
                <div className={styles.serviceImageOverlay}>
                  <div className={styles.serviceIcon}>{service.icon}</div>
                </div>
              </div>

              <div className={styles.serviceContent}>
                <OrnamentalFrame theme={index % 2 === 0 ? "black" : "gold"}>
                  <div className={styles.serviceInner}>
                    <span className={styles.serviceNumber}>0{service.id}</span>
                    <h2 className={styles.serviceTitle}>{service.title}</h2>
                    <div className={styles.serviceDivider}>
                      <svg viewBox="0 0 80 4" fill="none">
                        <path
                          d="M0 2 L80 2"
                          stroke="#b08d57"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                    <p className={styles.serviceDescription}>
                      {service.description}
                    </p>
                    <ul className={styles.serviceFeatures}>
                      {service.features.map((feature, idx) => (
                        <li key={idx}>
                          <span className={styles.featureDot} />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </OrnamentalFrame>
              </div>
            </div>
          ))}
        </section>

        {/* Process Section */}
        <section className={styles.process}>
          <div className={styles.processBg}>
            <Image
              src={LUXURY_IMAGES.processBg}
              alt="Process Background"
              fill
              sizes="100vw"
              style={{ objectFit: "cover" }}
              quality={90}
            />
          </div>
          <div className={styles.processOverlay} />

          <div className={styles.processContainer}>
            <div className={styles.processHeader}>
              <span className={styles.label}>Our Process</span>
              <h2 className={styles.processTitle}>How We Work</h2>
              <div className={styles.processTitleDivider}>
                <svg viewBox="0 0 100 10" fill="none">
                  <path
                    d="M0 5 Q 25 0, 50 5 T 100 5"
                    stroke="#1a1a1a"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <p className={styles.processSubtitle}>
                A structured approach to creating exceptional spaces
              </p>
            </div>

            <div className={styles.processGrid}>
              {process.map((item, index) => (
                <div
                  key={item.step}
                  className={styles.processStep}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={styles.stepIconWrapper}>
                    <div className={styles.stepIcon}>{item.icon}</div>
                  </div>
                  <span className={styles.stepNumber}>{item.step}</span>
                  <h3 className={styles.stepTitle}>{item.title}</h3>
                  <p className={styles.stepDescription}>{item.description}</p>
                  {index < process.length - 1 && (
                    <div className={styles.stepArrow}>
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Fees Section */}
        <section className={styles.fees}>
          <div className={styles.feesBg}>
            <Image
              src={LUXURY_IMAGES.feesBg}
              alt="Fees Background"
              fill
              sizes="100vw"
              style={{ objectFit: "cover" }}
              quality={90}
            />
          </div>
          <div className={styles.feesOverlay} />

          <div className={styles.feesContent}>
            <OrnamentalFrame theme="white">
              <div className={styles.feesInner}>
                <span className={styles.label}>Investment</span>
                <h2 className={styles.feesTitle}>Our Fees</h2>
                <div className={styles.feesDivider}>
                  <svg viewBox="0 0 100 10" fill="none">
                    <path
                      d="M0 5 Q 25 0, 50 5 T 100 5"
                      stroke="white"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
                <p className={styles.feesText}>
                  Our fees are tailored to each project based on scope and
                  complexity. We offer flexible fee structures including fixed
                  fees, percentage-based fees, and hourly rates. During our
                  initial consultation, we'll discuss the best approach for your
                  project and provide a detailed proposal.
                </p>
                <Link href="/contact" className={styles.feesLink}>
                  <span>Request a Consultation</span>
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
                  </svg>
                </Link>
              </div>
            </OrnamentalFrame>
          </div>
        </section>
      </main>
    </>
  );
}
