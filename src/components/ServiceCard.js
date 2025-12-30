import Link from "next/link";
import Image from "next/image";
import styles from "@/styles/ServiceCard.module.css";

export default function ServiceCard({ service }) {
  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image
          src={service.image}
          alt={service.title}
          fill
          style={{ objectFit: "cover" }}
        />
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{service.title}</h3>
        <p className={styles.description}>{service.description}</p>
        <Link href="/services" className={styles.link}>
          Learn More
          <span className={styles.arrow}>→</span>
        </Link>
      </div>
    </div>
  );
}
