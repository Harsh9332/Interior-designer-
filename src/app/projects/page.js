'use client'

import { useState } from 'react'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../lib/projects'
import styles from './page.module.css'

const categories = ['All', 'Residential', 'Commercial', 'Turnkey']

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter(
          (p) => p.category.toLowerCase() === activeCategory.toLowerCase()
        )

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <span className="eyebrow">Portfolio</span>
        <h1 className={styles.title}>Our Projects</h1>
        <p className={styles.intro}>
          A curated collection of spaces where form meets purpose.
        </p>
      </header>

      <nav className={styles.filters} aria-label="Project categories">
        {categories.map((category) => (
          <button
            key={category}
            className={`${styles.filterBtn} ${
              activeCategory === category ? styles.active : ''
            }`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </nav>

      <div className={styles.grid}>
        {filteredProjects.map((project, index) => (
          <div
            key={project.slug}
            className={styles.item}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <ProjectCard {...project} size="medium" />
          </div>
        ))}
      </div>
    </div>
  )
}