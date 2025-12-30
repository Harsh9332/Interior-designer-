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
        <title>Luxury Interior Design | Your Brand</title>
        <meta
          name="description"
          content="Award-winning luxury interior design studio"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.main}>
        {/* Hero Section */}
        <Hero
          title="Timeless Interiors"
          subtitle="Creating beautiful spaces that inspire and endure"
          backgroundImage="/images/hero-home.jpg"
          showButton={true}
          buttonText="View Our Work"
          buttonLink="/portfolio"
        />

        {/* Introduction Section */}
        <section className={styles.introduction}>
          <div className={styles.introContent}>
            <span className={styles.label}>Welcome</span>
            <h2 className={styles.introTitle}>
              Award-Winning Interior Design Studio
            </h2>
            <p className={styles.introText}>
              We are a renowned interior design studio specializing in creating
              timeless, elegant spaces. With over two decades of experience, we
              bring together exceptional craftsmanship, innovative design, and
              meticulous attention to detail.
            </p>
            <Link href="/about" className={styles.introLink}>
              Discover Our Story
              <span className={styles.arrow}>→</span>
            </Link>
          </div>
          <div className={styles.introImage}>
            <Image
              src="/images/intro-image.jpg"
              alt="Interior Design"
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
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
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
            <span className={styles.label}>What We Do</span>
            <h2 className={styles.sectionTitle}>Our Services</h2>
            <div className={styles.servicesList}>
              {services.map((service, index) => (
                <div key={index} className={styles.serviceItem}>
                  <span className={styles.serviceIcon}>{service.icon}</span>
                  <h3 className={styles.serviceTitle}>{service.title}</h3>
                  <p className={styles.serviceDesc}>{service.description}</p>
                </div>
              ))}
            </div>
            <Link href="/services" className={styles.servicesLink}>
              Explore Our Services
              <span className={styles.arrow}>→</span>
            </Link>
          </div>
          <div className={styles.servicesImage}>
            <Image
              src="/images/services-preview.jpg"
              alt="Our Services"
              fill
              style={{ objectFit: "cover" }}
            />
          </div>
        </section>

        {/* Testimonial */}
        <section className={styles.testimonial}>
          <div className={styles.testimonialContent}>
            <span className={styles.quoteIcon}>"</span>
            <blockquote className={styles.quote}>
              Working with this team has been an absolute pleasure. They
              understood our vision from day one and delivered a home that
              exceeded all our expectations. The attention to detail is
              remarkable.
            </blockquote>
            <cite className={styles.author}>— Sarah & James Mitchell</cite>
          </div>
        </section>

        {/* Instagram Feed */}
        <section className={styles.instagram}>
          <div className={styles.sectionHeader}>
            <span className={styles.label}>Follow Us</span>
            <h2 className={styles.sectionTitle}>@yourbrand</h2>
          </div>
          <div className={styles.instagramGrid}>
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className={styles.instagramItem}>
                <Image
                  src={`/images/instagram-${item}.jpg`}
                  alt="Instagram"
                  fill
                  style={{ objectFit: "cover" }}
                />
              </div>
            ))}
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
