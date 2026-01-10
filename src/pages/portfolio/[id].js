import { useRouter } from "next/router";
import { useState } from "react";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import OrnamentalFrame from "@/components/frames/OrnamentalFrame";
import styles from "@/styles/PortfolioDetail.module.css";

// Local Interior Design Background Images
const LUXURY_IMAGES = {
  heroBg: "/images/bg/download.jpg",
  infoBg: "/images/bg/download (1).jpg",
  galleryBg: "/images/bg/download (2).jpg",
  testimonialBg: "/images/bg/download (3).jpg",
};

// Project Data with Compressed Local Images
const projectData = {
  "master-bedroom-suite": {
    title: "Master Bedroom Suite",
    category: "Residential",
    location: "Luxury Home",
    year: "2024",
    duration: "8 Months",
    budget: "Premium",
    description: `This elegant master bedroom suite showcases sophisticated design with premium finishes and luxurious comfort. Our design approach focused on creating a serene retreat that balances modern amenities with timeless elegance.
    
    Working with high-quality materials and custom furnishings, we created a space that reflects refined taste and attention to detail. The neutral color palette and carefully selected textures create a calming atmosphere perfect for rest and relaxation.
    
    Every element was thoughtfully chosen to ensure the perfect harmony between style and functionality, resulting in a master suite that serves as a true sanctuary.`,
    services: [
      "Interior Design",
      "Custom Furniture",
      "Lighting Design",
      "Space Planning",
      "Material Selection",
      "Project Management",
    ],
    images: [
      "/images/MASTER BEDROOM CAM 01.jpg",
      "/images/MASTER BEDROOM 1.jpg",
      "/images/MASTER BEDROOM 2.jpg",
      "/images/MASTER BEDROOM CAM 03.jpg",
      "/images/1ST FLOOR MASTER BEDROOM CAM 02.jpg",
      "/images/MASTER BATHROOM 001.jpg",
    ],
    heroImage: "/images/MASTER BEDROOM CAM 01.jpg",
    testimonial: {
      quote: "The attention to detail and quality of craftsmanship exceeded our expectations. Our bedroom is now a perfect sanctuary.",
      author: "Satisfied Client",
      role: "Homeowner",
    },
  },
  "modern-kitchen-design": {
    title: "Modern Kitchen Design",
    category: "Residential",
    location: "Contemporary Home",
    year: "2024",
    duration: "6 Months",
    budget: "Premium",
    description: `A stunning modern kitchen that combines functionality with sophisticated design. This project showcases clean lines, premium appliances, and thoughtful storage solutions that make cooking and entertaining a pleasure.
    
    The design features high-end finishes, custom cabinetry, and state-of-the-art appliances. Every detail was carefully planned to create an efficient workflow while maintaining the aesthetic appeal.
    
    The result is a kitchen that serves as the heart of the home, perfect for both daily family meals and elegant entertaining.`,
    services: [
      "Kitchen Design",
      "Custom Cabinetry",
      "Appliance Selection",
      "Lighting Design",
      "Space Optimization",
      "Installation Management",
    ],
    images: [
      "/images/KITCHEN VIEW 01.jpg",
      "/images/KITCHEN VIEW 02.jpg",
      "/images/LIVING ROOM CAM 01 .jpg",
      "/images/MASTER BEDROOM 1.jpg",
      "/images/DAUGHTER BEDROOM CAM 01.jpg",
      "/images/SONS BEDROOM CAM 01.jpg",
    ],
    heroImage: "/images/KITCHEN VIEW 01.jpg",
    testimonial: {
      quote: "Our new kitchen is everything we dreamed of and more. The design is both beautiful and incredibly functional.",
      author: "Happy Family",
      role: "Kitchen Owners",
    },
  },
  "elegant-living-room": {
    title: "Elegant Living Room",
    category: "Residential",
    location: "Family Home",
    year: "2024",
    duration: "5 Months",
    budget: "Luxury",
    description: `A sophisticated living room design that creates the perfect space for relaxation and entertainment. This project demonstrates how thoughtful design can transform a space into an elegant gathering area for family and friends.
    
    The design incorporates comfortable seating, beautiful lighting, and carefully curated accessories. Rich textures and a harmonious color scheme create warmth and sophistication throughout the space.
    
    Every piece was selected to contribute to the overall aesthetic while ensuring maximum comfort and functionality for daily living.`,
    services: [
      "Interior Design",
      "Furniture Selection",
      "Color Consultation",
      "Lighting Design",
      "Accessory Styling",
      "Space Planning",
    ],
    images: [
      "/images/LIVING ROOM CAM 01 .jpg",
      "/images/MASTER BEDROOM CAM 01.jpg",
      "/images/KITCHEN VIEW 01.jpg",
      "/images/DAUGHTER BEDROOM CAM 01.jpg",
      "/images/PARENTS BEDROOM .jpg",
      "/images/SONS BEDROOM CAM 01.jpg",
    ],
    heroImage: "/images/LIVING ROOM CAM 01 .jpg",
    testimonial: {
      quote: "The living room has become our favorite space in the house. It's both elegant and comfortable for our family.",
      author: "Delighted Homeowners",
      role: "Living Room Users",
    },
  },
  "daughters-bedroom": {
    title: "Daughter's Bedroom",
    category: "Residential",
    location: "Family Home",
    year: "2024",
    duration: "4 Months",
    budget: "Premium",
    description: `A charming and functional bedroom design created specifically for a young family member. This project balances youthful energy with sophisticated design elements that will grow with the occupant.
    
    The design incorporates playful elements while maintaining elegance and functionality. Storage solutions and study areas were carefully integrated to support both rest and activities.
    
    The result is a bedroom that serves as both a peaceful retreat and an inspiring space for creativity and growth.`,
    services: [
      "Bedroom Design",
      "Custom Storage",
      "Study Area Planning",
      "Color Coordination",
      "Furniture Selection",
      "Safety Considerations",
    ],
    images: [
      "/images/DAUGHTER BEDROOM CAM 01.jpg",
      "/images/DAUGHTER BEDROOM CAM 02.jpg",
      "/images/SONS BEDROOM CAM 01.jpg",
      "/images/MASTER BEDROOM CAM 01.jpg",
      "/images/PARENTS BEDROOM .jpg",
      "/images/LIVING ROOM CAM 01 .jpg",
    ],
    heroImage: "/images/DAUGHTER BEDROOM CAM 01.jpg",
    testimonial: {
      quote: "Our daughter absolutely loves her new room. It's perfect for her age and will grow with her beautifully.",
      author: "Proud Parents",
      role: "Family",
    },
  },
};

export default function PortfolioDetail() {
  const router = useRouter();
  const { id } = router.query;
  const [selectedImage, setSelectedImage] = useState(null);

  // Get project data (fallback to first project for demo)
  const project = projectData[id] || projectData["master-bedroom-suite"];

  if (!project) {
    return (
      <div className={styles.loading}>
        <div className={styles.loadingSpinner} />
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>{project.title} | Eleganti Luxury Design</title>
        <meta
          name="description"
          content={`${project.title} - ${project.location}. Luxury interior design project by Eleganti.`}
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.main}>
        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={styles.heroImage}>
            <Image
              src={project.heroImage}
              alt={project.title}
              fill
              sizes="100vw"
              style={{ objectFit: "cover" }}
              priority
              quality={90}
            />
          </div>
          <div className={styles.heroOverlay} />
          <div className={styles.heroContent}>
            <div className={styles.heroInner}>
              <span className={styles.category}>{project.category}</span>
              <h1 className={styles.title}>{project.title}</h1>
              <div className={styles.titleDivider}>
                <svg viewBox="0 0 150 10" fill="none">
                  <path
                    d="M0 5 Q 37.5 0, 75 5 T 150 5"
                    stroke="white"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <div className={styles.heroMeta}>
                <span className={styles.location}>
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                  </svg>
                  {project.location}
                </span>
                <span className={styles.year}>{project.year}</span>
              </div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className={styles.scrollIndicator}>
            <div className={styles.scrollMouse}>
              <div className={styles.scrollWheel} />
            </div>
            <span>Scroll to explore</span>
          </div>
        </section>

        {/* Project Info Section */}
        <section className={styles.projectInfo}>
          <div className={styles.infoBg}>
            <Image
              src={LUXURY_IMAGES.infoBg}
              alt="Background"
              fill
              sizes="100vw"
              style={{ objectFit: "cover" }}
              quality={90}
            />
          </div>
          <div className={styles.infoOverlay} />

          <div className={styles.infoContainer}>
            <div className={styles.infoGrid}>
              {/* Main Content */}
              <div className={styles.infoMain}>
                <OrnamentalFrame theme="gold">
                  <div className={styles.infoMainContent}>
                    <span className={styles.label}>Project Overview</span>
                    <h2 className={styles.infoTitle}>About the Project</h2>
                    <div className={styles.description}>
                      {project.description
                        .split("\n\n")
                        .map((paragraph, index) => (
                          <p key={index}>{paragraph.trim()}</p>
                        ))}
                    </div>
                  </div>
                </OrnamentalFrame>
              </div>

              {/* Sidebar */}
              <div className={styles.infoSidebar}>
                <OrnamentalFrame theme="black">
                  <div className={styles.sidebarContent}>
                    <div className={styles.infoBlock}>
                      <div className={styles.blockIcon}>
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                        </svg>
                      </div>
                      <h3>Location</h3>
                      <p>{project.location}</p>
                    </div>

                    <div className={styles.infoBlock}>
                      <div className={styles.blockIcon}>
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z" />
                        </svg>
                      </div>
                      <h3>Year Completed</h3>
                      <p>{project.year}</p>
                    </div>

                    <div className={styles.infoBlock}>
                      <div className={styles.blockIcon}>
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z" />
                          <path d="M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
                        </svg>
                      </div>
                      <h3>Duration</h3>
                      <p>{project.duration}</p>
                    </div>

                    <div className={styles.infoBlock}>
                      <div className={styles.blockIcon}>
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <path d="M20 6h-2.18c.11-.31.18-.65.18-1 0-1.66-1.34-3-3-3-1.05 0-1.96.54-2.5 1.35l-.5.67-.5-.68C10.96 2.54 10.05 2 9 2 7.34 2 6 3.34 6 5c0 .35.07.69.18 1H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-5-2c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zM9 4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm11 15H4v-2h16v2zm0-5H4V8h5.08L7 10.83 8.62 12 11 8.76l1-1.36 1 1.36L15.38 12 17 10.83 14.92 8H20v6z" />
                        </svg>
                      </div>
                      <h3>Services</h3>
                      <ul className={styles.servicesList}>
                        {project.services.map((service, index) => (
                          <li key={index}>
                            <span className={styles.serviceDot} />
                            {service}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </OrnamentalFrame>
              </div>
            </div>
          </div>
        </section>

        {/* Image Gallery Section */}
        <section className={styles.gallery}>
          <div className={styles.galleryBg}>
            <Image
              src={LUXURY_IMAGES.galleryBg}
              alt="Gallery Background"
              fill
              sizes="100vw"
              style={{ objectFit: "cover" }}
              quality={90}
            />
          </div>
          <div className={styles.galleryOverlay} />

          <div className={styles.galleryContainer}>
            <div className={styles.galleryHeader}>
              <span className={styles.label}>Visual Journey</span>
              <h2 className={styles.galleryTitle}>Project Gallery</h2>
              <div className={styles.galleryDivider}>
                <svg viewBox="0 0 100 10" fill="none">
                  <path
                    d="M0 5 Q 25 0, 50 5 T 100 5"
                    stroke="#1a1a1a"
                    strokeWidth="2"
                  />
                </svg>
              </div>
            </div>

            <div className={styles.galleryGrid}>
              {project.images.map((image, index) => (
                <div
                  key={index}
                  className={`${styles.galleryItem} ${
                    index === 0 || index === 3 ? styles.large : ""
                  }`}
                  onClick={() => setSelectedImage(image)}
                >
                  <div className={styles.galleryImageWrapper}>
                    <Image
                      src={image}
                      alt={`${project.title} - Image ${index + 1}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      style={{ objectFit: "cover" }}
                      quality={85}
                    />
                  </div>
                  <div className={styles.galleryOverlayItem}>
                    <div className={styles.zoomIcon}>
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
                        <path d="M12 10h-2v2H9v-2H7V9h2V7h1v2h2v1z" />
                      </svg>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonial Section */}
        {project.testimonial && (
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
                    {project.testimonial.quote}
                  </blockquote>
                  <cite className={styles.author}>
                    <span className={styles.authorLine} />
                    <span className={styles.authorName}>
                      {project.testimonial.author}
                    </span>
                    <span className={styles.authorRole}>
                      {project.testimonial.role}
                    </span>
                  </cite>
                </div>
              </OrnamentalFrame>
            </div>
          </section>
        )}

        {/* Navigation Section */}
        <section className={styles.navigation}>
          <div className={styles.navigationContainer}>
            <Link href="/portfolio" className={styles.backLink}>
              <svg
                className={styles.backArrow}
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
              </svg>
              <span>Back to Portfolio</span>
            </Link>

            <Link href="/contact" className={styles.contactLink}>
              <span>Start Your Project</span>
              <svg
                className={styles.contactArrow}
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
              </svg>
            </Link>
          </div>
        </section>

        {/* Lightbox Modal */}
        {selectedImage && (
          <div
            className={styles.lightbox}
            onClick={() => setSelectedImage(null)}
          >
            <div className={styles.lightboxContent}>
              <button
                className={styles.lightboxClose}
                onClick={() => setSelectedImage(null)}
                aria-label="Close lightbox"
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                </svg>
              </button>
              <Image
                src={selectedImage}
                alt="Project detail"
                fill
                sizes="100vw"
                style={{ objectFit: "contain" }}
                quality={95}
              />
            </div>
          </div>
        )}
      </main>
    </>
  );
}
