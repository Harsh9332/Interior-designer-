import { useRouter } from "next/router";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import styles from "@/styles/PortfolioDetail.module.css";

// Mock data - in real app, fetch from API/database
const projectData = {
  "georgian-manor-house": {
    title: "Georgian Manor House",
    category: "Country Homes",
    location: "Cotswolds, England",
    year: "2023",
    description: `This magnificent Georgian manor house underwent a complete transformation, 
    blending period features with contemporary comfort. Our design approach honored the 
    building's rich history while creating warm, inviting spaces for modern family living.
    
    Working closely with skilled artisans and craftspeople, we restored original features 
    including ornate ceiling plasterwork, grand fireplaces, and beautiful oak flooring. 
    The color palette draws inspiration from the surrounding Cotswold landscape.`,
    services: [
      "Interior Design",
      "Furniture Design",
      "Art Curation",
      "Landscape Consultation",
    ],
    images: [
      "/images/project-detail-1.jpg",
      "/images/project-detail-2.jpg",
      "/images/project-detail-3.jpg",
      "/images/project-detail-4.jpg",
      "/images/project-detail-5.jpg",
      "/images/project-detail-6.jpg",
    ],
    heroImage: "/images/portfolio-1.jpg",
    testimonial: {
      quote:
        "The team understood our vision perfectly and created a home that exceeds our dreams.",
      author: "Lord & Lady Pemberton",
    },
  },
  "mayfair-residence": {
    title: "Mayfair Residence",
    category: "Town Houses",
    location: "London, England",
    year: "2023",
    description: `A sophisticated townhouse in the heart of Mayfair, this project showcases 
    contemporary luxury within a historic setting. We created elegant entertaining spaces 
    while maintaining the intimate character essential for London living.
    
    The design features rich textures, bespoke furniture, and carefully curated art. 
    Each room flows seamlessly into the next, creating a sense of space and light 
    throughout this prestigious London home.`,
    services: [
      "Interior Design",
      "Space Planning",
      "Custom Millwork",
      "Lighting Design",
    ],
    images: [
      "/images/project-detail-2.jpg",
      "/images/project-detail-1.jpg",
      "/images/project-detail-4.jpg",
      "/images/project-detail-3.jpg",
      "/images/project-detail-6.jpg",
      "/images/project-detail-5.jpg",
    ],
    heroImage: "/images/portfolio-2.jpg",
    testimonial: {
      quote:
        "Exceptional attention to detail and flawless execution. Our home is now perfect.",
      author: "Mr. & Mrs. Harrison",
    },
  },
  "tuscan-villa": {
    title: "Tuscan Villa",
    category: "International",
    location: "Tuscany, Italy",
    year: "2022",
    description: `Set among rolling hills and vineyards, this Tuscan villa celebrates the beauty 
    of Italian craftsmanship and design. We worked with local artisans to create spaces 
    that honor traditional techniques while providing modern comfort.
    
    Natural materials, warm earth tones, and handcrafted details create an authentic 
    Italian atmosphere. The design seamlessly blends indoor and outdoor living, 
    perfect for the Mediterranean climate.`,
    services: [
      "Interior Design",
      "Architectural Consultation",
      "Artisan Coordination",
      "Outdoor Living Design",
    ],
    images: [
      "/images/project-detail-3.jpg",
      "/images/project-detail-5.jpg",
      "/images/project-detail-1.jpg",
      "/images/project-detail-6.jpg",
      "/images/project-detail-2.jpg",
      "/images/project-detail-4.jpg",
    ],
    heroImage: "/images/portfolio-3.jpg",
    testimonial: {
      quote:
        "They captured the essence of Tuscany while creating a truly luxurious retreat.",
      author: "Famiglia Rossi",
    },
  },
  "contemporary-farmhouse": {
    title: "Contemporary Farmhouse",
    category: "New Builds",
    location: "Hampshire, England",
    year: "2023",
    description: `This new build farmhouse combines traditional English countryside charm with 
    contemporary design principles. Clean lines and modern amenities are balanced with 
    natural materials and rustic textures.
    
    The open-plan living areas are designed for family life, while private spaces 
    offer quiet retreats. Large windows frame views of the surrounding countryside, 
    bringing the beauty of nature indoors.`,
    services: [
      "Interior Design",
      "New Build Consultation",
      "Kitchen Design",
      "Landscape Integration",
    ],
    images: [
      "/images/project-detail-4.jpg",
      "/images/project-detail-6.jpg",
      "/images/project-detail-2.jpg",
      "/images/project-detail-5.jpg",
      "/images/project-detail-1.jpg",
      "/images/project-detail-3.jpg",
    ],
    heroImage: "/images/portfolio-4.jpg",
    testimonial: {
      quote:
        "Our dream home became reality. Every detail was thoughtfully considered.",
      author: "The Johnson Family",
    },
  },
  "chelsea-townhouse": {
    title: "Chelsea Townhouse",
    category: "Town Houses",
    location: "London, England",
    year: "2022",
    description: `A complete renovation of a Victorian townhouse in prestigious Chelsea. 
    We preserved the building's architectural heritage while creating bright, 
    contemporary living spaces for a young family.
    
    The design features a neutral palette with bold accent colors, custom storage 
    solutions, and flexible spaces that adapt to family life. Original features 
    were carefully restored and integrated with modern interventions.`,
    services: [
      "Interior Design",
      "Renovation Management",
      "Custom Storage Solutions",
      "Heritage Restoration",
    ],
    images: [
      "/images/project-detail-5.jpg",
      "/images/project-detail-3.jpg",
      "/images/project-detail-6.jpg",
      "/images/project-detail-1.jpg",
      "/images/project-detail-4.jpg",
      "/images/project-detail-2.jpg",
    ],
    heroImage: "/images/portfolio-5.jpg",
    testimonial: {
      quote:
        "They transformed our house into a beautiful family home that works perfectly for us.",
      author: "Sarah & James Mitchell",
    },
  },
  "lakeside-retreat": {
    title: "Lakeside Retreat",
    category: "Country Homes",
    location: "Lake District, England",
    year: "2023",
    description: `Nestled on the shores of Lake Windermere, this retreat celebrates the natural 
    beauty of the Lake District. The design draws inspiration from the surrounding 
    landscape, using natural materials and a palette inspired by the lakes and fells.
    
    Large windows maximize views of the lake, while cozy interiors provide warmth 
    and comfort. The design creates a perfect balance between relaxation and 
    sophisticated entertaining.`,
    services: [
      "Interior Design",
      "Furniture Selection",
      "Textile Design",
      "Outdoor Terrace Design",
    ],
    images: [
      "/images/project-detail-6.jpg",
      "/images/project-detail-4.jpg",
      "/images/project-detail-5.jpg",
      "/images/project-detail-2.jpg",
      "/images/project-detail-3.jpg",
      "/images/project-detail-1.jpg",
    ],
    heroImage: "/images/portfolio-6.jpg",
    testimonial: {
      quote:
        "A perfect retreat that captures the magic of the Lake District in every detail.",
      author: "Dr. & Mrs. Thompson",
    },
  },
  "provence-estate": {
    title: "Provence Estate",
    category: "International",
    location: "Provence, France",
    year: "2022",
    description: `This historic estate in Provence required sensitive restoration to preserve 
    its 18th-century character while creating comfortable modern living. We worked 
    with French artisans to restore original features and source authentic materials.
    
    The design celebrates Provençal style with lavender-inspired colors, antique 
    furnishings, and traditional textiles. Every room tells a story of French 
    craftsmanship and timeless elegance.`,
    services: [
      "Historic Restoration",
      "Interior Design",
      "Antique Sourcing",
      "Garden Design Consultation",
    ],
    images: [
      "/images/project-detail-1.jpg",
      "/images/project-detail-6.jpg",
      "/images/project-detail-3.jpg",
      "/images/project-detail-4.jpg",
      "/images/project-detail-5.jpg",
      "/images/project-detail-2.jpg",
    ],
    heroImage: "/images/portfolio-7.jpg",
    testimonial: {
      quote:
        "They brought our château back to life while respecting its incredible history.",
      author: "Monsieur & Madame Dubois",
    },
  },
  "modern-country-home": {
    title: "Modern Country Home",
    category: "New Builds",
    location: "Surrey, England",
    year: "2023",
    description: `A striking new build that redefines country living for the 21st century. 
    Clean architectural lines are softened with natural materials and warm textures, 
    creating a home that feels both contemporary and timeless.
    
    The design emphasizes connection with nature through floor-to-ceiling windows 
    and seamless indoor-outdoor living. Smart home technology is discretely 
    integrated throughout.`,
    services: [
      "Interior Design",
      "New Build Collaboration",
      "Smart Home Integration",
      "Sustainable Design",
    ],
    images: [
      "/images/project-detail-2.jpg",
      "/images/project-detail-4.jpg",
      "/images/project-detail-1.jpg",
      "/images/project-detail-5.jpg",
      "/images/project-detail-6.jpg",
      "/images/project-detail-3.jpg",
    ],
    heroImage: "/images/portfolio-8.jpg",
    testimonial: {
      quote:
        "A perfect blend of modern luxury and countryside tranquility. Absolutely stunning.",
      author: "The Williams Family",
    },
  },
};

export default function ProjectDetail() {
  const router = useRouter();
  const { id } = router.query;

  // Get project data (fallback to first project for demo)
  const project = projectData[id] || projectData["georgian-manor-house"];

  return (
    <>
      <Head>
        <title>{project.title} | ELEGANTI</title>
        <meta
          name="description"
          content={`${project.title} - ${project.location}`}
        />
      </Head>

      <main className={styles.main}>
        {/* Hero */}
        <section className={styles.hero}>
          <div className={styles.heroImage}>
            <Image
              src={project.heroImage}
              alt={project.title}
              fill
              style={{ objectFit: "cover" }}
              priority
            />
          </div>
          <div className={styles.heroOverlay}>
            <div className={styles.heroContent}>
              <span className={styles.category}>{project.category}</span>
              <h1 className={styles.title}>{project.title}</h1>
              <span className={styles.location}>{project.location}</span>
            </div>
          </div>
        </section>

        {/* Project Info */}
        <section className={styles.projectInfo}>
          <div className={styles.infoGrid}>
            <div className={styles.infoMain}>
              <h2 className={styles.infoTitle}>About the Project</h2>
              <div className={styles.description}>
                {project.description.split("\n\n").map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div className={styles.infoSidebar}>
              <div className={styles.infoBlock}>
                <h3>Location</h3>
                <p>{project.location}</p>
              </div>
              <div className={styles.infoBlock}>
                <h3>Year</h3>
                <p>{project.year}</p>
              </div>
              <div className={styles.infoBlock}>
                <h3>Services</h3>
                <ul className={styles.servicesList}>
                  {project.services.map((service, index) => (
                    <li key={index}>{service}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Image Gallery */}
        <section className={styles.gallery}>
          <div className={styles.galleryGrid}>
            {project.images.map((image, index) => (
              <div
                key={index}
                className={`${styles.galleryItem} ${
                  index === 0 || index === 3 ? styles.large : ""
                }`}
              >
                <Image
                  src={image}
                  alt={`${project.title} - Image ${index + 1}`}
                  fill
                  style={{ objectFit: "cover" }}
                />
              </div>
            ))}
          </div>
        </section>

        {/* Testimonial */}
        {project.testimonial && (
          <section className={styles.testimonial}>
            <div className={styles.testimonialContent}>
              <span className={styles.quoteIcon}>"</span>
              <blockquote>{project.testimonial.quote}</blockquote>
              <cite>— {project.testimonial.author}</cite>
            </div>
          </section>
        )}

        {/* Navigation */}
        <section className={styles.navigation}>
          <Link href="/portfolio" className={styles.backLink}>
            <span className={styles.arrow}>←</span>
            Back to Portfolio
          </Link>
        </section>
      </main>
    </>
  );
}
