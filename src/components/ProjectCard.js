import Link from "next/link";
import Image from "next/image";
import styles from "@/styles/ProjectCard.module.css";

export default function ProjectCard({ project }) {
  return (
    <Link href={`/portfolio/${project.slug}`} className={styles.card}>
      <div className={styles.cardInner}>
        {/* Image Section */}
        <div className={styles.imageWrapper}>
          <div className={styles.imageContainer}>
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              style={{ objectFit: "cover" }}
              quality={85}
            />
          </div>

          {/* Decorative Frame */}
          <div className={styles.imageFrame}>
            <div className={styles.frameCorner} data-corner="tl" />
            <div className={styles.frameCorner} data-corner="tr" />
            <div className={styles.frameCorner} data-corner="bl" />
            <div className={styles.frameCorner} data-corner="br" />
          </div>

          {/* Overlay */}
          <div className={styles.overlay}>
            <div className={styles.overlayContent}>
              <div className={styles.viewProjectBtn}>
                <span className={styles.btnText}>View Project</span>
                <svg
                  className={styles.btnArrow}
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
                </svg>
              </div>

              {/* Decorative Elements */}
              <div className={styles.overlayDeco}>
                <svg viewBox="0 0 100 10" fill="none">
                  <path
                    d="M0 5 Q 25 0, 50 5 T 100 5"
                    stroke="white"
                    strokeWidth="1"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Category Badge */}
          <div className={styles.categoryBadge}>
            <span className={styles.categoryText}>{project.category}</span>
          </div>
        </div>

        {/* Content Section */}
        <div className={styles.content}>
          <div className={styles.contentInner}>
            <h3 className={styles.title}>{project.title}</h3>

            {project.location && (
              <div className={styles.location}>
                <svg
                  className={styles.locationIcon}
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
                <span>{project.location}</span>
              </div>
            )}

            {project.description && (
              <p className={styles.description}>{project.description}</p>
            )}

            {/* Bottom Divider */}
            <div className={styles.contentDivider}>
              <svg viewBox="0 0 80 4" fill="none">
                <path
                  d="M0 2 L80 2"
                  stroke="#b08d57"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
