import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import styles from "@/styles/Services.module.css";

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
    image: "/images/service-interior.jpg",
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
    image: "/images/service-architecture.jpg",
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
    image: "/images/service-project.jpg",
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
    image: "/images/service-furniture.jpg",
  },
];

const process = [
  {
    step: "01",
    title: "Initial Consultation",
    description:
      "We begin with an in-depth consultation to understand your vision, lifestyle, and requirements.",
  },
  {
    step: "02",
    title: "Concept Development",
    description:
      "Our team develops initial concepts and mood boards to establish the design direction.",
  },
  {
    step: "03",
    title: "Design Development",
    description:
      "We refine the design, select materials, and create detailed drawings and specifications.",
  },
  {
    step: "04",
    title: "Implementation",
    description:
      "Our project team manages the implementation, ensuring every detail is executed perfectly.",
  },
  {
    step: "05",
    title: "Installation",
    description:
      "We oversee the final installation and styling, bringing your vision to life.",
  },
];

export default function Services() {
  return (
    <>
      <Head>
        <title>Services | Your Brand</title>
        <meta
          name="description"
          content="Our comprehensive interior design and architecture services"
        />
      </Head>

      <main className={styles.main}>
        <Hero
          title="Our Services"
          subtitle="Comprehensive design solutions for exceptional homes"
          backgroundImage="/images/hero-services.jpg"
        />

        {/* Introduction */}
        <section className={styles.introduction}>
          <div className={styles.introContent}>
            <span className={styles.label}>What We Offer</span>
            <h2 className={styles.introTitle}>A Complete Design Experience</h2>
            <p className={styles.introText}>
              We offer a comprehensive range of services to transform your
              property into a beautiful, functional home. From initial concept
              through to final installation, our expert team is with you every
              step of the way.
            </p>
          </div>
        </section>

        {/* Services List */}
        <section className={styles.servicesList}>
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`${styles.serviceItem} ${
                index % 2 !== 0 ? styles.reverse : ""
              }`}
            >
              <div className={styles.serviceImage}>
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className={styles.serviceContent}>
                <span className={styles.serviceNumber}>0{service.id}</span>
                <h2 className={styles.serviceTitle}>{service.title}</h2>
                <p className={styles.serviceDescription}>
                  {service.description}
                </p>
                <ul className={styles.serviceFeatures}>
                  {service.features.map((feature, idx) => (
                    <li key={idx}>{feature}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </section>

        {/* Process */}
        <section className={styles.process}>
          <div className={styles.processHeader}>
            <span className={styles.label}>Our Process</span>
            <h2 className={styles.processTitle}>How We Work</h2>
            <p className={styles.processSubtitle}>
              A structured approach to creating exceptional spaces
            </p>
          </div>
          <div className={styles.processGrid}>
            {process.map((item) => (
              <div key={item.step} className={styles.processStep}>
                <span className={styles.stepNumber}>{item.step}</span>
                <h3 className={styles.stepTitle}>{item.title}</h3>
                <p className={styles.stepDescription}>{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Fees */}
        <section className={styles.fees}>
          <div className={styles.feesContent}>
            <span className={styles.label}>Investment</span>
            <h2 className={styles.feesTitle}>Our Fees</h2>
            <p className={styles.feesText}>
              Our fees are tailored to each project based on scope and
              complexity. We offer flexible fee structures including fixed fees,
              percentage-based fees, and hourly rates. During our initial
              consultation, we'll discuss the best approach for your project and
              provide a detailed proposal.
            </p>
            <Link href="/contact" className={styles.feesLink}>
              Request a Consultation
              <span className={styles.arrow}>→</span>
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
