import Link from "next/link";
import Image from "next/image";
import styles from "@/styles/ProjectCard.module.css";

export default function ProjectCard({ project }) {
  return (
    <Link href={`/portfolio/${project.slug}`} className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image
          src={project.image}
          alt={project.title}
          fill
          style={{ objectFit: "cover" }}
        />
        <div className={styles.overlay}>
          <span className={styles.viewProject}>View Project</span>
        </div>
      </div>
      <div className={styles.content}>
        <span className={styles.category}>{project.category}</span>
        <h3 className={styles.title}>{project.title}</h3>
        {project.location && (
          <span className={styles.location}>{project.location}</span>
        )}
      </div>
    </Link>
  );
}
