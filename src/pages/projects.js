import { useState } from "react";
import Head from "next/head";
import Hero from "@/components/Hero";
import ProjectCard from "@/components/ProjectCard";
import styles from "@/styles/Portfolio.module.css";

const categories = [
  "All",
  "Country Homes",
  "Town Houses",
  "International",
  "New Builds",
];

const projects = [
  {
    id: 1,
    title: "Georgian Manor House",
    category: "Country Homes",
    location: "Cotswolds, England",
    image: "/images/portfolio-1.jpg",
    slug: "georgian-manor-house",
  },
  {
    id: 2,
    title: "Mayfair Residence",
    category: "Town Houses",
    location: "London, England",
    image: "/images/portfolio-2.jpg",
    slug: "mayfair-residence",
  },
  {
    id: 3,
    title: "Tuscan Villa",
    category: "International",
    location: "Tuscany, Italy",
    image: "/images/portfolio-3.jpg",
    slug: "tuscan-villa",
  },
  {
    id: 4,
    title: "Contemporary Farmhouse",
    category: "New Builds",
    location: "Hampshire, England",
    image: "/images/portfolio-4.jpg",
    slug: "contemporary-farmhouse",
  },
  {
    id: 5,
    title: "Chelsea Townhouse",
    category: "Town Houses",
    location: "London, England",
    image: "/images/portfolio-5.jpg",
    slug: "chelsea-townhouse",
  },
  {
    id: 6,
    title: "Lakeside Retreat",
    category: "Country Homes",
    location: "Lake District, England",
    image: "/images/portfolio-6.jpg",
    slug: "lakeside-retreat",
  },
  {
    id: 7,
    title: "Provence Estate",
    category: "International",
    location: "Provence, France",
    image: "/images/portfolio-7.jpg",
    slug: "provence-estate",
  },
  {
    id: 8,
    title: "Modern Country Home",
    category: "New Builds",
    location: "Surrey, England",
    image: "/images/portfolio-8.jpg",
    slug: "modern-country-home",
  },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <>
      <Head>
        <title>Portfolio | ELEGANTI</title>
        <meta
          name="description"
          content="Explore our collection of beautifully designed homes"
        />
      </Head>

      <main className={styles.main}>
        <Hero
          title="Our Projects"
          subtitle="A collection of our finest work"
          backgroundImage="/images/hero-portfolio.jpg"
        />

        {/* Filter */}
        <section className={styles.filterSection}>
          <div className={styles.filterContainer}>
            {categories.map((category) => (
              <button
                key={category}
                className={`${styles.filterBtn} ${
                  activeCategory === category ? styles.active : ""
                }`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </section>

        {/* Projects Grid */}
        <section className={styles.projectsSection}>
          <div className={styles.projectsGrid}>
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        {/* Stats */}
        <section className={styles.stats}>
          <div className={styles.statsGrid}>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>200+</span>
              <span className={styles.statLabel}>Projects Completed</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>20+</span>
              <span className={styles.statLabel}>Years Experience</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>15</span>
              <span className={styles.statLabel}>Design Awards</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>12</span>
              <span className={styles.statLabel}>Countries</span>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
