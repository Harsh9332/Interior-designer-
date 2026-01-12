import { useState } from "react";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import JournalCard from "@/components/JournalCard";
import OrnamentalFrame from "@/components/frames/OrnamentalFrame";
import styles from "@/styles/Journal.module.css";

// Luxury Interior Background Images
const LUXURY_IMAGES = {
  heroJournal: "/images/MASTER BEDROOM CAM 01.jpg",
  categoriesBg: "/images/bg/download.jpg",
  featuredBg: "/images/LIVING ROOM CAM 01 .jpg",
  articlesBg: "/images/bg/download (1).jpg",
  newsletterBg: "/images/WhatsApp Image 2026-01-08 at 9.54.18 AM (1).jpeg",
};

// Articles Data with Local Images
const articles = [
  {
    id: 1,
    title: "The Art of Layering Textures",
    excerpt:
      "Discover how to create depth and interest in your interiors through the thoughtful layering of textures and materials.",
    category: "Design Tips",
    date: "March 15, 2024",
    image: "/images/MASTER BEDROOM 1.jpg",
    slug: "art-of-layering-textures",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "Spring Design Trends 2024",
    excerpt:
      "Explore the key design trends shaping interiors this spring, from color palettes to material choices.",
    category: "Trends",
    date: "March 10, 2024",
    image: "/images/KITCHEN VIEW 02.jpg",
    slug: "spring-design-trends-2024",
    readTime: "7 min read",
  },
  {
    id: 3,
    title: "Behind the Scenes: Cotswold Project",
    excerpt:
      "Take an exclusive look at our latest country house project in the heart of the Cotswolds.",
    category: "Projects",
    date: "March 5, 2024",
    image: "/images/DAUGHTER BEDROOM CAM 01.jpg",
    slug: "behind-scenes-cotswold",
    readTime: "10 min read",
  },
  {
    id: 4,
    title: "Choosing the Perfect Paint Color",
    excerpt:
      "Our comprehensive guide to selecting paint colors that will stand the test of time in your home.",
    category: "Design Tips",
    date: "February 28, 2024",
    image: "/images/SONS BEDROOM CAM 01.jpg",
    slug: "choosing-perfect-paint-color",
    readTime: "6 min read",
  },
  {
    id: 5,
    title: "Interview with Artisan Furniture Maker",
    excerpt:
      "We speak with master craftsman about the art of bespoke furniture making and traditional techniques.",
    category: "Interviews",
    date: "February 20, 2024",
    image: "/images/MASTER BATHROOM 001.jpg",
    slug: "interview-artisan-furniture",
    readTime: "8 min read",
  },
  {
    id: 6,
    title: "Sustainable Design Practices",
    excerpt:
      "How we incorporate sustainability into our design process without compromising on luxury and elegance.",
    category: "Sustainability",
    date: "February 15, 2024",
    image: "/images/PARENTS BEDROOM .jpg",
    slug: "sustainable-design-practices",
    readTime: "9 min read",
  },
];

// Categories
const categories = [
  { name: "All", icon: "★" },
  { name: "Design Tips", icon: "✦" },
  { name: "Trends", icon: "◆" },
  { name: "Projects", icon: "◈" },
  { name: "Interviews", icon: "◊" },
  { name: "Sustainability", icon: "✧" },
];

export default function Journal() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
  };

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubscribed(true);
    setEmail("");
    setTimeout(() => setIsSubscribed(false), 5000);
  };

  const filteredArticles =
    activeCategory === "All"
      ? articles
      : articles.filter((article) => article.category === activeCategory);

  return (
    <>
      <Head>
        <title>Journal | Eleganti Luxury Design</title>
        <meta
          name="description"
          content="Design inspiration, tips, and behind-the-scenes stories from our luxury interior design studio."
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
          title="Journal"
          subtitle="Design inspiration and stories from our studio"
          backgroundImage={LUXURY_IMAGES.heroJournal}
        />

        {/* Categories Section */}
        <section className={styles.categories}>
          <div className={styles.categoriesBg}>
            <Image
              src={LUXURY_IMAGES.categoriesBg}
              alt="Categories Background"
              fill
              sizes="100vw"
              style={{ objectFit: "cover" }}
              quality={90}
            />
          </div>
          <div className={styles.categoriesOverlay} />

          <div className={styles.categoriesContainer}>
            <OrnamentalFrame theme="gold">
              <div className={styles.categoriesContent}>
                <div className={styles.categoriesHeader}>
                  <span className={styles.label}>Explore By</span>
                  <h2 className={styles.categoriesTitle}>Topics</h2>
                  <div className={styles.categoriesDivider}>
                    <svg viewBox="0 0 100 10" fill="none">
                      <path
                        d="M0 5 Q 25 0, 50 5 T 100 5"
                        stroke="#b08d57"
                        strokeWidth="2"
                      />
                    </svg>
                  </div>
                </div>

                <div className={styles.categoryList}>
                  {categories.map((category) => (
                    <button
                      key={category.name}
                      className={`${styles.categoryBtn} ${
                        activeCategory === category.name ? styles.active : ""
                      }`}
                      onClick={() => handleCategoryChange(category.name)}
                    >
                      <span className={styles.categoryIcon}>
                        {category.icon}
                      </span>
                      <span>{category.name}</span>
                    </button>
                  ))}
                </div>

                <div className={styles.resultsCount}>
                  <span className={styles.countNumber}>
                    {filteredArticles.length}
                  </span>
                  <span className={styles.countLabel}>
                    {filteredArticles.length === 1 ? "Article" : "Articles"}
                  </span>
                </div>
              </div>
            </OrnamentalFrame>
          </div>
        </section>

        {/* Featured Article Section */}
        <section className={styles.featured}>
          <div className={styles.featuredBg}>
            <Image
              src={LUXURY_IMAGES.featuredBg}
              alt="Featured Background"
              fill
              sizes="100vw"
              style={{ objectFit: "cover" }}
              quality={90}
            />
          </div>
          <div className={styles.featuredOverlay} />

          <div className={styles.featuredContainer}>
            <div className={styles.featuredHeader}>
              <span className={styles.label}>Latest</span>
              <h2 className={styles.featuredSectionTitle}>Featured Story</h2>
              <div className={styles.featuredDivider}>
                <svg viewBox="0 0 100 10" fill="none">
                  <path
                    d="M0 5 Q 25 0, 50 5 T 100 5"
                    stroke="#1a1a1a"
                    strokeWidth="2"
                  />
                </svg>
              </div>
            </div>

            <div className={styles.featuredContent}>
              <div className={styles.featuredImageWrapper}>
                <div className={styles.featuredImage}>
                  <Image
                    src={articles[0].image}
                    alt={articles[0].title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    style={{ objectFit: "cover" }}
                    priority
                    quality={90}
                  />
                </div>
                <div className={styles.featuredBadge}>
                  <span>Featured</span>
                </div>
              </div>

              <div className={styles.featuredTextWrapper}>
                <OrnamentalFrame theme="black">
                  <div className={styles.featuredText}>
                    <span className={styles.featuredCategory}>
                      {articles[0].category}
                    </span>
                    <h3 className={styles.featuredTitle}>
                      {articles[0].title}
                    </h3>
                    <p className={styles.featuredExcerpt}>
                      {articles[0].excerpt}
                    </p>
                    <div className={styles.featuredMeta}>
                      <span className={styles.metaDate}>
                        {articles[0].date}
                      </span>
                      <span className={styles.metaDot}>•</span>
                      <span className={styles.metaRead}>
                        {articles[0].readTime}
                      </span>
                    </div>
                    <Link
                      href={`/journal/${articles[0].slug}`}
                      className={styles.readMoreBtn}
                    >
                      <span>Read Full Story</span>
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
                      </svg>
                    </Link>
                  </div>
                </OrnamentalFrame>
              </div>
            </div>
          </div>
        </section>

        {/* Articles Grid Section */}
        <section className={styles.articles}>
          <div className={styles.articlesBg}>
            <Image
              src={LUXURY_IMAGES.articlesBg}
              alt="Articles Background"
              fill
              sizes="100vw"
              style={{ objectFit: "cover" }}
              quality={90}
            />
          </div>
          <div className={styles.articlesOverlay} />

          <div className={styles.articlesContainer}>
            <div className={styles.articlesHeader}>
              <span className={styles.label}>More Stories</span>
              <h2 className={styles.articlesTitle}>Recent Articles</h2>
              <div className={styles.articlesDivider}>
                <svg viewBox="0 0 100 10" fill="none">
                  <path
                    d="M0 5 Q 25 0, 50 5 T 100 5"
                    stroke="#1a1a1a"
                    strokeWidth="2"
                  />
                </svg>
              </div>
            </div>

            <div className={styles.articlesGrid}>
              {filteredArticles.slice(1).map((article, index) => (
                <div
                  key={article.id}
                  className={styles.articleCard}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <JournalCard article={article} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className={styles.newsletter}>
          <div className={styles.newsletterBg}>
            <Image
              src={LUXURY_IMAGES.newsletterBg}
              alt="Newsletter Background"
              fill
              sizes="100vw"
              style={{ objectFit: "cover" }}
              quality={90}
            />
          </div>
          <div className={styles.newsletterOverlay} />

          <div className={styles.newsletterContent}>
            <OrnamentalFrame theme="white">
              <div className={styles.newsletterInner}>
                <div className={styles.newsletterIcon}>
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                </div>
                <span className={styles.label}>Stay Inspired</span>
                <h2 className={styles.newsletterTitle}>
                  Subscribe to Our Newsletter
                </h2>
                <div className={styles.newsletterDivider}>
                  <svg viewBox="0 0 100 10" fill="none">
                    <path
                      d="M0 5 Q 25 0, 50 5 T 100 5"
                      stroke="white"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
                <p className={styles.newsletterText}>
                  Receive design inspiration, exclusive content, and updates
                  directly to your inbox. Join our community of design
                  enthusiasts.
                </p>

                {isSubscribed ? (
                  <div className={styles.successMessage}>
                    <div className={styles.successIcon}>
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                      </svg>
                    </div>
                    <p>Thank you for subscribing!</p>
                  </div>
                ) : (
                  <form
                    className={styles.newsletterForm}
                    onSubmit={handleNewsletterSubmit}
                  >
                    <div className={styles.formWrapper}>
                      <input
                        type="email"
                        placeholder="Enter your email address"
                        className={styles.newsletterInput}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                      <button
                        type="submit"
                        className={styles.newsletterBtn}
                        disabled={isSubmitting}
                      >
                        <span>
                          {isSubmitting ? "Subscribing..." : "Subscribe"}
                        </span>
                        {isSubmitting && <div className={styles.btnSpinner} />}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </OrnamentalFrame>
          </div>
        </section>
      </main>
    </>
  );
}
