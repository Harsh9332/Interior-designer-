import styles from "@/styles/frames/ArtDecoFrame.module.css";

export default function ArtDecoFrame({ 
  children, 
  variant = "gold", 
  size = "medium" 
}) {
  return (
    <div className={`${styles.frame} ${styles[variant]} ${styles[size]}`}>
      <div className={styles.content}>
        {children}
      </div>
    </div>
  );
}