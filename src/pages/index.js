import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import Hero from "@/components/Hero";
import ProjectCard from "@/components/ProjectCard";
import OrnamentalFrame from "@/components/frames/OrnamentalFrame";
import styles from "@/styles/Home.module.css";

// Local Interior Design Background Images
const LUXURY_IMAGES = {
  introBg: "/images/bg/download.jpg",
  introImage: "/images/LIVING ROOM CAM 01 .jpg",
  servicesBg: "/images/bg/download (1).jpg",
  servicesImage: "/images/PARENTS BEDROOM .jpg",
  processBg: "/images/bg/download (2).jpg",
  testimonialBg: "/images/WhatsApp Image 2026-01-08 at 9.54.18 AM.jpeg",
  ctaBg: "/images/bg/download (4).jpg",
};

// Featured Projects with Local Images
const featuredProjects = [
  {
    id: 1,
    title: "Master Bedroom Suite",
    category: "Residential",
    location: "Luxury Home",
    image: "/images/MASTER BEDROOM CAM 01.jpg",
    slug: "master-bedroom-suite",
    description: "Elegant design with premium finishes",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "Modern Kitchen Design",
    category: "Residential",
    location: "Contemporary Home",
    image: "/images/KITCHEN VIEW 01.jpg",
    slug: "modern-kitchen-design",
    description: "Functional luxury with sophisticated style",
    readTime: "6 min read",
  },
  {
    id: 3,
    title: "Elegant Living Room",
    category: "Residential",
    location: "Family Home",
    image: "/images/LIVING ROOM CAM 01 .jpg",
    slug: "elegant-living-room",
    description: "Comfortable sophistication for family living",
    readTime: "4 min read",
  },
  {
    id: 4,
    title: "Daughter's Bedroom",
    category: "Residential",
    location: "Family Home",
    image: "/images/DAUGHTER BEDROOM CAM 01.jpg",
    slug: "daughters-bedroom",
    description: "Youthful elegance with timeless appeal",
    readTime: "3 min read",
  },
];

// Services Data
const services = [
  {
    title: "Interior Architecture",
    description:
      "Complete interior design services from concept to completion with bespoke luxury solutions.",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3zm0 2.84l6 5.4V18h-2v-6H8v6H6v-6.76l6-5.4z" />
      </svg>
    ),
  },
  {
    title: "Architectural Design",
    description:
      "Innovative architectural planning and design for new builds, extensions and complete renovations.",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M6.5 10h-2v7h2v-7zm6 0h-2v7h2v-7zm8.5 9H2v2h19v-2zm-2.5-9h-2v7h2v-7zm-7-6.74L16.71 6H6.29l5.21-2.74m0-2.26L2 6v2h19V6l-9.5-5z" />
      </svg>
    ),
  },
  {
    title: "Project Management",
    description:
      "Full white-glove project management ensuring seamless delivery and exceptional quality control.",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1s-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
      </svg>
    ),
  },
];

// Process Steps
const processSteps = [
  {
    number: "01",
    title: "Consultation",
    description:
      "Understanding your vision, lifestyle, and requirements through in-depth discovery.",
  },
  {
    number: "02",
    title: "Design Development",
    description:
      "Creating detailed concepts, mood boards and 3D visualizations for your approval.",
  },
  {
    number: "03",
    title: "Implementation",
    description:
      "Managing every aspect of project execution with meticulous attention to detail.",
  },
  {
    number: "04",
    title: "Final Reveal",
    description:
      "Complete styling and handover of your beautifully transformed luxury space.",
  },
];

// Statistics
const stats = [
  { number: "200+", label: "Projects Completed" },
  { number: "25+", label: "Years Experience" },
  { number: "50+", label: "Design Awards" },
  { number: "100%", label: "Client Satisfaction" },
];

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <>
      <Head>
        <title>Eleganti | Award-Winning Luxury Interior Design Studio</title>
        <meta
          name="description"
          content="Award-winning luxury interior design studio creating timeless, elegant spaces with exceptional craftsmanship and innovative design since 1998."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <link
          rel="preload"
          href="/fonts/brown-sugar.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.main}>
        {/* Hero Section */}
        <Hero
          title="Luxury Interior Design"
          showButton={false}
          autoplay={true}
        />

        {/* Statistics Section */}
        <section className={styles.stats}>
          <div className={styles.statsOverlay} />
          <div className={styles.statsContainer}>
            {stats.map((stat, index) => (
              <div
                key={index}
                className={styles.statItem}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={styles.statIcon}>
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2L15.09 8.26L22 9L17 14L18.18 21L12 17.77L5.82 21L7 14L2 9L8.91 8.26L12 2Z" />
                  </svg>
                </div>
                <span className={styles.statNumber}>{stat.number}</span>
                <span className={styles.statLabel}>{stat.label}</span>
                <div className={styles.statLine} />
              </div>
            ))}
          </div>
        </section>

        {/* Introduction Section */}
        <section className={styles.introduction}>
          <div className={styles.introBg}>
            <Image
              src={LUXURY_IMAGES.introBg}
              alt="Introduction Background"
              fill
              sizes="100vw"
              style={{ objectFit: "cover" }}
              quality={90}
            />
          </div>
          <div className={styles.introOverlay} />

          <div className={styles.introContainer}>
            <div className={styles.introContent}>
              <OrnamentalFrame theme="gold">
                <div className={styles.introInner}>
                  <span className={styles.label}>Established 1998</span>
                  <h2 className={styles.introTitle}>
                    Crafting Extraordinary Luxury Spaces
                  </h2>
                  <div className={styles.titleDivider}>
                    <svg viewBox="0 0 100 10" fill="none">
                      <path
                        d="M0 5 Q 25 0, 50 5 T 100 5"
                        stroke="#b08d57"
                        strokeWidth="2"
                      />
                    </svg>
                  </div>
                  <p className={styles.introText}>
                    We create bespoke luxury interiors for the world's most
                    discerning clientele. Each project is a masterpiece of
                    sophisticated design, premium materials, and impeccable
                    craftsmanship that defines modern luxury living.
                  </p>
                  <div className={styles.introFeatures}>
                    <div className={styles.feature}>
                      <span className={styles.featureIcon}>◆</span>
                      <span>Bespoke Luxury Design</span>
                    </div>
                    <div className={styles.feature}>
                      <span className={styles.featureIcon}>◆</span>
                      <span>Premium Materials & Finishes</span>
                    </div>
                    <div className={styles.feature}>
                      <span className={styles.featureIcon}>◆</span>
                      <span>White-Glove Service</span>
                    </div>
                  </div>
                  <Link href="/about" className={styles.introLink}>
                    <span>Explore Our Legacy</span>
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
                    </svg>
                  </Link>
                </div>
              </OrnamentalFrame>
            </div>

            <div className={styles.introImageWrapper}>
              <div className={styles.introImage}>
                <Image
                  src={LUXURY_IMAGES.introImage}
                  alt="Luxury Interior Design"
                  fill
                  sizes="50vw"
                  style={{ objectFit: "cover" }}
                  quality={90}
                />
              </div>
              <div className={styles.luxuryBadge}>
                <span className={styles.badgeIcon}>✦</span>
                <span className={styles.badgeText}>Luxury Redefined</span>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Projects Section */}
        <section className={styles.projects}>
          <div className={styles.projectsContainer}>
            <div className={styles.sectionHeader}>
              <span className={styles.label}>Portfolio Showcase</span>
              <h2 className={styles.sectionTitle}>Featured Projects</h2>
              <div className={styles.sectionDivider}>
                <svg viewBox="0 0 100 10" fill="none">
                  <path
                    d="M0 5 Q 25 0, 50 5 T 100 5"
                    stroke="#1a1a1a"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <p className={styles.sectionSubtitle}>
                Explore our collection of beautifully designed luxury homes
              </p>
            </div>

            <div className={styles.projectsGrid}>
              {featuredProjects.map((project, index) => (
                <div
                  key={project.id}
                  className={styles.projectCard}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <ProjectCard project={project} />
                </div>
              ))}
            </div>

            <div className={styles.projectsCta}>
              <Link href="/portfolio" className={styles.viewAllBtn}>
                <span>View All Projects</span>
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
                </svg>
              </Link>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className={styles.services}>
          <div className={styles.servicesBg}>
            <Image
              src={LUXURY_IMAGES.servicesBg}
              alt="Services Background"
              fill
              sizes="100vw"
              style={{ objectFit: "cover" }}
              quality={90}
            />
          </div>
          <div className={styles.servicesOverlay} />

          <div className={styles.servicesContainer}>
            <div className={styles.servicesContent}>
              <OrnamentalFrame theme="black">
                <div className={styles.servicesInner}>
                  <span className={styles.label}>Luxury Services</span>
                  <h2 className={styles.sectionTitle}>
                    Exquisite Design Solutions
                  </h2>
                  <div className={styles.sectionDivider}>
                    <svg viewBox="0 0 100 10" fill="none">
                      <path
                        d="M0 5 Q 25 0, 50 5 T 100 5"
                        stroke="#b08d57"
                        strokeWidth="2"
                      />
                    </svg>
                  </div>
                  <p className={styles.servicesIntro}>
                    From concept to completion, we deliver unparalleled luxury
                    design experiences tailored to your sophisticated lifestyle.
                  </p>

                  <div className={styles.servicesList}>
                    {services.map((service, index) => (
                      <div
                        key={index}
                        className={styles.serviceItem}
                        style={{ animationDelay: `${index * 0.15}s` }}
                      >
                        <div className={styles.serviceIcon}>{service.icon}</div>
                        <div className={styles.serviceContent}>
                          <h3 className={styles.serviceTitle}>
                            {service.title}
                          </h3>
                          <p className={styles.serviceDesc}>
                            {service.description}
                          </p>
                        </div>
                        <div className={styles.serviceAccent} />
                      </div>
                    ))}
                  </div>

                  <Link href="/services" className={styles.servicesLink}>
                    <span>Discover All Services</span>
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
                    </svg>
                  </Link>
                </div>
              </OrnamentalFrame>
            </div>

            <div className={styles.servicesImageWrapper}>
              <div className={styles.servicesImage}>
                <Image
                  src={LUXURY_IMAGES.servicesImage}
                  alt="Luxury Design Services"
                  fill
                  sizes="50vw"
                  style={{ objectFit: "cover" }}
                  quality={90}
                />
              </div>
              <div className={styles.goldAccent} />
            </div>
          </div>
        </section>

        {/* Image Gallery Section */}
        <section className={styles.gallery}>
          <div className={styles.sectionHeader}>
            <span className={styles.label}>Our Work</span>
            <h2 className={styles.sectionTitle}>Interior Design Gallery</h2>
            <p className={styles.sectionSubtitle}>
              Explore our stunning interior design projects
            </p>
          </div>
          <div className={styles.galleryGrid}>
            <div className={styles.galleryItem}>
              <Image
                src="/images/LIVING ROOM CAM 01 .jpg"
                alt="Living Room Design"
                fill
                style={{ objectFit: "cover" }}
              />
              <div className={styles.galleryOverlay}>
                <span className={styles.galleryTitle}>Living Room</span>
              </div>
            </div>
            <div className={styles.galleryItem}>
              <Image
                src="/images/KITCHEN VIEW 01.jpg"
                alt="Kitchen Design"
                fill
                style={{ objectFit: "cover" }}
              />
              <div className={styles.galleryOverlay}>
                <span className={styles.galleryTitle}>Kitchen</span>
              </div>
            </div>
            <div className={styles.galleryItem}>
              <Image
                src="/images/MASTER BEDROOM CAM 01.jpg"
                alt="Master Bedroom Design"
                fill
                style={{ objectFit: "cover" }}
              />
              <div className={styles.galleryOverlay}>
                <span className={styles.galleryTitle}>Master Bedroom</span>
              </div>
            </div>
            <div className={styles.galleryItem}>
              <Image
                src="/images/MASTER BATHROOM 001.jpg"
                alt="Master Bathroom Design"
                fill
                style={{ objectFit: "cover" }}
              />
              <div className={styles.galleryOverlay}>
                <span className={styles.galleryTitle}>Master Bathroom</span>
              </div>
            </div>
            <div className={styles.galleryItem}>
              <Image
                src="/images/DAUGHTER BEDROOM CAM 01.jpg"
                alt="Daughter Bedroom Design"
                fill
                style={{ objectFit: "cover" }}
              />
              <div className={styles.galleryOverlay}>
                <span className={styles.galleryTitle}>Daughter's Room</span>
              </div>
            </div>
            <div className={styles.galleryItem}>
              <Image
                src="/images/SONS BEDROOM CAM 01.jpg"
                alt="Son Bedroom Design"
                fill
                style={{ objectFit: "cover" }}
              />
              <div className={styles.galleryOverlay}>
                <span className={styles.galleryTitle}>Son's Room</span>
              </div>
            </div>
          </div>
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
            <div className={styles.sectionHeader}>
              <span className={styles.label}>Our Process</span>
              <h2 className={styles.sectionTitle}>How We Work</h2>
              <div className={styles.sectionDivider}>
                <svg viewBox="0 0 100 10" fill="none">
                  <path
                    d="M0 5 Q 25 0, 50 5 T 100 5"
                    stroke="#1a1a1a"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <p className={styles.sectionSubtitle}>
                A seamless journey from concept to completion
              </p>
            </div>

            <div className={styles.processSteps}>
              {processSteps.map((step, index) => (
                <div
                  key={index}
                  className={styles.processStep}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className={styles.stepNumber}>{step.number}</div>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepDesc}>{step.description}</p>
                  {index < processSteps.length - 1 && (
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

        {/* Testimonial Section */}
        <section className={styles.testimonial}>
          <div className={styles.testimonialBg}>
            <Image
              src={LUXURY_IMAGES.testimonialBg}
              alt="Testimonial Background"
              fill
              sizes="100vw"
              style={{ objectFit: "cover" }}
              quality={90}
            />
          </div>
          <div className={styles.testimonialOverlay} />

          <div className={styles.testimonialContent}>
            <OrnamentalFrame theme="white">
              <div className={styles.testimonialInner}>
                <div className={styles.quoteIcon}>
                  <svg viewBox="0 0 100 100" fill="currentColor">
                    <path d="M20 40c0-11 9-20 20-20v10c-5.5 0-10 4.5-10 10v5h15v30H20V40zm40 0c0-11 9-20 20-20v10c-5.5 0-10 4.5-10 10v5h15v30H60V40z" />
                  </svg>
                </div>
                <blockquote className={styles.quote}>
                  "Eleganti delivered exceptional results that exceeded our
                  expectations. Their professionalism and attention to detail
                  are unmatched in the industry."
                </blockquote>
                <cite className={styles.author}>
                  <span className={styles.authorLine} />
                  <span className={styles.authorName}>Sarah Mitchell</span>
                  <span className={styles.authorTitle}>
                    CEO, Mitchell Properties
                  </span>
                </cite>
              </div>
            </OrnamentalFrame>
          </div>
        </section>

        {/* Call to Action Section */}
        {/* <section className={styles.cta}>
          <div className={styles.ctaBg}>
            <Image
              src={LUXURY_IMAGES.ctaBg}
              alt="CTA Background"
              fill
              sizes="100vw"
              style={{ objectFit: "cover" }}
              quality={90}
            />
          </div>
          <div className={styles.ctaOverlay} />

          <div className={styles.ctaContent}>
            <div className={styles.ctaOrnament}>
              <svg viewBox="0 0 200 40" fill="none">
                <path
                  d="M10 20 Q 30 5, 50 20 T 90 20 M110 20 Q 130 5, 150 20 T 190 20"
                  stroke="#d4af37"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <h2 className={styles.ctaTitle}>Ready to Start Your Project?</h2>
            <p className={styles.ctaText}>
              Let's create something extraordinary together
            </p>
            <Link href="/contact" className={styles.ctaButton}>
              <span>Get In Touch</span>
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
              </svg>
            </Link>
          </div>
        </section> */}
      </main>
    </>
  );
}
