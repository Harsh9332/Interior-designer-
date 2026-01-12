import { useState } from "react";
import Head from "next/head";
import Image from "next/image";
import Hero from "@/components/Hero";
import ProjectCard from "@/components/ProjectCard";
import OrnamentalFrame from "@/components/frames/OrnamentalFrame";
import styles from "@/styles/Project.module.css";

// Local Interior Design Background Images
const LUXURY_IMAGES = {
  // Hero Section
  heroPortfolio: "/images/MASTER BEDROOM CAM 01.jpg",

  // Filter Section Background
  filterBg: "/images/bg/download.jpg",

  // Projects Section Background
  projectsBg: "/images/bg/download (1).jpg",

  // Stats Section Background
  statsBg: "/images/WhatsApp Image 2026-01-08 at 9.54.16 AM (1).jpeg",
};

// Categories for filtering
const categories = [
  "All Projects",
  "Country Homes",
  "Town Houses",
  "International",
  "New Builds",
  "Luxury Estates",
];

// Projects Data with Local Images
const projects = [
  {
    id: 1,
    title: "Master Bedroom Suite",
    category: "Country Homes",
    location: "Luxury Home",
    image: "/images/MASTER BEDROOM CAM 01.jpg",
    slug: "master-bedroom-suite",
    description: "Elegant design with premium finishes",
  },
  {
    id: 2,
    title: "Modern Kitchen Design",
    category: "Town Houses",
    location: "Contemporary Home",
    image: "/images/KITCHEN VIEW 01.jpg",
    slug: "modern-kitchen-design",
    description: "Functional luxury with sophisticated style",
  },
  {
    id: 3,
    title: "Elegant Living Room",
    category: "International",
    location: "Family Home",
    image: "/images/LIVING ROOM CAM 01 .jpg",
    slug: "elegant-living-room",
    description: "Comfortable sophistication for family living",
  },
  {
    id: 4,
    title: "Master Bathroom Design",
    category: "New Builds",
    location: "Luxury Home",
    image: "/images/MASTER BATHROOM 001.jpg",
    slug: "master-bathroom-design",
    description: "Spa-like luxury and modern functionality",
  },
  {
    id: 5,
    title: "Daughter's Bedroom",
    category: "Town Houses",
    location: "Family Home",
    image: "/images/DAUGHTER BEDROOM CAM 01.jpg",
    slug: "daughters-bedroom",
    description: "Youthful elegance with timeless appeal",
  },
  {
    id: 6,
    title: "Son's Bedroom",
    category: "Country Homes",
    location: "Family Home",
    image: "/images/SONS BEDROOM CAM 01.jpg",
    slug: "sons-bedroom",
    description: "Modern comfort with personal style",
  },
  {
    id: 7,
    title: "Parents' Bedroom",
    category: "International",
    location: "Luxury Home",
    image: "/images/PARENTS BEDROOM .jpg",
    slug: "parents-bedroom",
    description: "Serene retreat with elegant touches",
  },
  {
    id: 8,
    title: "Second Master Bedroom",
    category: "New Builds",
    location: "Luxury Home",
    image: "/images/MASTER BEDROOM 1.jpg",
    slug: "second-master-bedroom",
    description: "Additional luxury suite with premium amenities",
  },
  {
    id: 9,
    title: "Kitchen View Alternative",
    category: "Luxury Estates",
    location: "Contemporary Home",
    image: "/images/KITCHEN VIEW 02.jpg",
    slug: "kitchen-view-alternative",
    description: "Alternative perspective of modern kitchen design",
  },
  {
    id: 10,
    title: "Daughter's Room Alternative",
    category: "Luxury Estates",
    location: "Family Home",
    image: "/images/DAUGHTER BEDROOM CAM 02.jpg",
    slug: "daughters-room-alternative",
    description: "Different angle showcasing room's versatility",
  },
  {
    id: 11,
    title: "Son's Room Alternative",
    category: "International",
    location: "Family Home",
    image: "/images/SONS BEDROOM CAM 02.jpg",
    slug: "sons-room-alternative",
    description: "Additional view of personalized bedroom design",
  },
  {
    id: 12,
    title: "Master Bedroom Alternative",
    category: "Country Homes",
    location: "Luxury Home",
    image: "/images/MASTER BEDROOM 2.jpg",
    slug: "master-bedroom-alternative",
    description: "Sophisticated luxury in neutral tones",
  },
];

// Statistics Data
const stats = [
  { number: "200+", label: "Projects Completed" },
  { number: "20+", label: "Years Experience" },
  { number: "50+", label: "Design Awards" },
  { number: "15", label: "Countries" },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All Projects");
  const [isAnimating, setIsAnimating] = useState(false);

  const handleCategoryChange = (category) => {
    setIsAnimating(true);
    setActiveCategory(category);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const filteredProjects =
    activeCategory === "All Projects"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <>
      <Head>
        <title>Portfolio | Eleganti Luxury Design</title>
        <meta
          name="description"
          content="Explore our collection of beautifully designed luxury homes and estates across the world."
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
          title="Our Projects"
          subtitle="A collection of our finest luxury projects"
          backgroundImage={LUXURY_IMAGES.heroPortfolio}
        />

        {/* Filter Section */}
        <section className={styles.filterSection}>
          {/* Background Image */}
          <div className={styles.filterBg}>
            <Image
              src={LUXURY_IMAGES.filterBg}
              alt="Filter Background"
              fill
              sizes="100vw"
              style={{ objectFit: "cover" }}
              quality={90}
            />
          </div>
          <div className={styles.filterOverlay} />

          <div className={styles.filterContainer}>
            <OrnamentalFrame theme="gold">
              <div className={styles.filterInner}>
                <div className={styles.filterHeader}>
                  <span className={styles.filterLabel}>Explore By</span>
                  <h2 className={styles.filterTitle}>Project Categories</h2>
                  <div className={styles.filterDivider}>
                    <svg viewBox="0 0 100 10" fill="none">
                      <path
                        d="M0 5 Q 25 0, 50 5 T 100 5"
                        stroke="#b08d57"
                        strokeWidth="2"
                      />
                    </svg>
                  </div>
                </div>

                <div className={styles.filterButtons}>
                  {categories.map((category) => (
                    <button
                      key={category}
                      className={`${styles.filterBtn} ${
                        activeCategory === category ? styles.active : ""
                      }`}
                      onClick={() => handleCategoryChange(category)}
                    >
                      <span className={styles.btnText}>{category}</span>
                      {activeCategory === category && (
                        <span className={styles.btnUnderline} />
                      )}
                    </button>
                  ))}
                </div>

                <div className={styles.projectCount}>
                  <span className={styles.countNumber}>
                    {filteredProjects.length}
                  </span>
                  <span className={styles.countLabel}>
                    {filteredProjects.length === 1 ? "Project" : "Projects"}
                  </span>
                </div>
              </div>
            </OrnamentalFrame>
          </div>
        </section>

        {/* Projects Grid Section */}
        <section className={styles.projectsSection}>
          {/* Background Image */}
          <div className={styles.projectsBg}>
            <Image
              src={LUXURY_IMAGES.projectsBg}
              alt="Projects Background"
              fill
              sizes="100vw"
              style={{ objectFit: "cover" }}
              quality={90}
            />
          </div>
          <div className={styles.projectsOverlay} />

          <div className={styles.projectsContainer}>
            <div
              className={`${styles.projectsGrid} ${
                isAnimating ? styles.fadeOut : styles.fadeIn
              }`}
            >
              {filteredProjects.length > 0 ? (
                filteredProjects.map((project, index) => (
                  <div
                    key={project.id}
                    className={styles.projectCardWrapper}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <ProjectCard project={project} />
                  </div>
                ))
              ) : (
                <div className={styles.emptyState}>
                  <div className={styles.emptyIcon}>
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z" />
                    </svg>
                  </div>
                  <h3>No Projects Found</h3>
                  <p>Try selecting a different category</p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className={styles.stats}>
          {/* Background Image */}
          <div className={styles.statsBg}>
            <Image
              src={LUXURY_IMAGES.statsBg}
              alt="Statistics Background"
              fill
              sizes="100vw"
              style={{ objectFit: "cover" }}
              quality={90}
            />
          </div>
          <div className={styles.statsOverlay} />

          <div className={styles.statsContent}>
            <OrnamentalFrame theme="white">
              <div className={styles.statsInner}>
                <div className={styles.statsHeader}>
                  <span className={styles.statsLabel}>Our Achievement</span>
                  <h2 className={styles.statsTitle}>Excellence in Numbers</h2>
                  <div className={styles.statsDivider}>
                    <svg viewBox="0 0 100 10" fill="none">
                      <path
                        d="M0 5 Q 25 0, 50 5 T 100 5"
                        stroke="white"
                        strokeWidth="2"
                      />
                    </svg>
                  </div>
                </div>

                <div className={styles.statsGrid}>
                  {stats.map((stat, index) => (
                    <div
                      key={index}
                      className={styles.statItem}
                      style={{ animationDelay: `${index * 0.2}s` }}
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
              </div>
            </OrnamentalFrame>
          </div>
        </section>
      </main>
    </>
  );
}
