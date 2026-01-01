import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import Hero from "@/components/Hero";
import ProjectCard from "@/components/ProjectCard";
import styles from "@/styles/Home.module.css";

const featuredProjects = [
  {
    id: 1,
    title: "Country Manor House",
    category: "Residential",
    image: "/images/project1.jpg",
    slug: "country-manor-house",
  },
  {
    id: 2,
    title: "London Townhouse",
    category: "Residential",
    image: "/images/project2.jpg",
    slug: "london-townhouse",
  },
  {
    id: 3,
    title: "Cotswold Retreat",
    category: "Residential",
    image: "/images/project3.jpg",
    slug: "cotswold-retreat",
  },
  {
    id: 4,
    title: "Coastal Villa",
    category: "Residential",
    image: "/images/project4.jpg",
    slug: "coastal-villa",
  },
];

const services = [
  {
    title: "Interior Design",
    description:
      "Complete interior design services from concept to completion.",
    icon: "✦",
  },
  {
    title: "Architecture",
    description:
      "Architectural planning and design for new builds and renovations.",
    icon: "✦",
  },
  {
    title: "Project Management",
    description: "Full project management ensuring seamless delivery.",
    icon: "✦",
  },
];

export default function Home() {
  return (
    <>
      <Head>
        <title>Eleganti | Luxury Interior Design Studio</title>
        <meta
          name="description"
          content="Award-winning luxury interior design studio creating timeless, elegant spaces with exceptional craftsmanship and innovative design."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,400&family=Montserrat:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </Head>

      <main className={styles.main}>
        {/* Hero Section */}
        <Hero
          title="ELEGANTI"
          subtitle="Luxury Interior Design & Architecture"
          showButton={true}
          buttonText="DISCOVER LUXURY"
          buttonLink="/portfolio"
        />

        {/* Stats Section */}
        <section className={styles.stats}>
          <div className={styles.statsContainer}>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>150+</span>
              <span className={styles.statLabel}>Projects Completed</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>25+</span>
              <span className={styles.statLabel}>Years Experience</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>50+</span>
              <span className={styles.statLabel}>Design Awards</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>100%</span>
              <span className={styles.statLabel}>Client Satisfaction</span>
            </div>
          </div>
        </section>

        {/* Introduction Section */}
        <section className={styles.introduction}>
          <div className={styles.introContent}>
            <span className={styles.label}>ESTABLISHED 1998</span>
            <h2 className={styles.introTitle}>
              Crafting Extraordinary Luxury Spaces
            </h2>
            <p className={styles.introText}>
              We create bespoke luxury interiors for the world's most discerning clientele. 
              Each project is a masterpiece of sophisticated design, premium materials, 
              and impeccable craftsmanship that defines modern luxury living.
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
              EXPLORE OUR LEGACY
              <span className={styles.arrow}>→</span>
            </Link>
          </div>
          <div className={styles.introImage}>
            <div className={styles.luxuryOverlay}>
              <div className={styles.luxuryBadge}>
                <span className={styles.badgeIcon}>✦</span>
                <span>LUXURY</span>
                <span>REDEFINED</span>
              </div>
            </div>
            <Image
              src="/images/intro-image.jpg"
              alt="Luxury Interior Design"
              fill
              style={{ objectFit: "cover" }}
            />
          </div>
        </section>

        {/* Featured Projects */}
        <section className={styles.projects}>
          <div className={styles.sectionHeader}>
            <span className={styles.label}>Portfolio</span>
            <h2 className={styles.sectionTitle}>Featured Projects</h2>
            <p className={styles.sectionSubtitle}>
              Explore our collection of beautifully designed homes
            </p>
          </div>
          <div className={styles.projectsGrid}>
            {featuredProjects.map((project, index) => (
              <div key={project.id} style={{'--index': index}}>
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
          <div className={styles.projectsCta}>
            <Link href="/portfolio" className={styles.viewAllBtn}>
              View All Projects
            </Link>
          </div>
        </section>

        {/* Services Preview */}
        <section className={styles.servicesPreview}>
          <div className={styles.servicesContent}>
            <span className={styles.label}>LUXURY SERVICES</span>
            <h2 className={styles.sectionTitle}>Exquisite Design Solutions</h2>
            <p className={styles.servicesIntro}>
              From concept to completion, we deliver unparalleled luxury design experiences 
              tailored to your sophisticated lifestyle.
            </p>
            <div className={styles.servicesList}>
              {services.map((service, index) => (
                <div key={index} className={styles.serviceItem} style={{'--service-index': index}}>
                  <div className={styles.serviceHeader}>
                    <span className={styles.luxuryIcon}>✦</span>
                    <h3 className={styles.serviceTitle}>{service.title}</h3>
                  </div>
                  <p className={styles.serviceDesc}>{service.description}</p>
                  <div className={styles.serviceAccent}></div>
                </div>
              ))}
            </div>
            <Link href="/services" className={styles.servicesLink}>
              DISCOVER ALL SERVICES
              <span className={styles.arrow}>→</span>
            </Link>
          </div>
          <div className={styles.servicesImage}>
            <div className={styles.goldAccent}></div>
            <Image
              src="/images/services-preview.jpg"
              alt="Luxury Design Services"
              fill
              style={{ objectFit: "cover" }}
            />
          </div>
        </section>

        {/* Process Section */}
        <section className={styles.process}>
          <div className={styles.processContainer}>
            <div className={styles.sectionHeader}>
              <span className={styles.label}>Our Process</span>
              <h2 className={styles.sectionTitle}>How We Work</h2>
              <p className={styles.sectionSubtitle}>
                A seamless journey from concept to completion
              </p>
            </div>
            <div className={styles.processSteps}>
              <div className={styles.processStep}>
                <div className={styles.stepNumber} style={{'--step-index': 0}}>01</div>
                <h3 className={styles.stepTitle}>Consultation</h3>
                <p className={styles.stepDesc}>Understanding your vision, lifestyle, and requirements</p>
              </div>
              <div className={styles.processStep}>
                <div className={styles.stepNumber} style={{'--step-index': 1}}>02</div>
                <h3 className={styles.stepTitle}>Design Development</h3>
                <p className={styles.stepDesc}>Creating detailed concepts and 3D visualizations</p>
              </div>
              <div className={styles.processStep}>
                <div className={styles.stepNumber} style={{'--step-index': 2}}>03</div>
                <h3 className={styles.stepTitle}>Implementation</h3>
                <p className={styles.stepDesc}>Managing every aspect of the project execution</p>
              </div>
              <div className={styles.processStep}>
                <div className={styles.stepNumber} style={{'--step-index': 3}}>04</div>
                <h3 className={styles.stepTitle}>Completion</h3>
                <p className={styles.stepDesc}>Final styling and handover of your dream space</p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonial */}
        <section className={styles.testimonial}>
          <div className={styles.testimonialContent}>
            <blockquote className={styles.quote}>
              "Eleganti delivered exceptional results that exceeded our expectations. 
              Their professionalism and attention to detail are unmatched in the industry."
            </blockquote>
            <div className={styles.authorInfo}>
              <cite className={styles.author}>Sarah Mitchell</cite>
              <span className={styles.authorTitle}>CEO, Mitchell Properties</span>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className={styles.cta}>
          <div className={styles.ctaContent}>
            <h2 className={styles.ctaTitle}>Ready to Start Your Project?</h2>
            <p className={styles.ctaText}>
              Let's create something beautiful together
            </p>
            <Link href="/contact" className={styles.ctaButton}>
              Get In Touch
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
