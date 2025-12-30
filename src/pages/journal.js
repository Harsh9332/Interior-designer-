import Head from "next/head";
import Hero from "@/components/Hero";
import JournalCard from "@/components/JournalCard";
import styles from "@/styles/Journal.module.css";

const articles = [
  {
    id: 1,
    title: "The Art of Layering Textures",
    excerpt:
      "Discover how to create depth and interest in your interiors through the thoughtful layering of textures.",
    category: "Design Tips",
    date: "March 15, 2024",
    image: "/images/journal-1.jpg",
    slug: "art-of-layering-textures",
  },
  {
    id: 2,
    title: "Spring Design Trends 2024",
    excerpt:
      "Explore the key design trends shaping interiors this spring, from color palettes to material choices.",
    category: "Trends",
    date: "March 10, 2024",
    image: "/images/journal-2.jpg",
    slug: "spring-design-trends-2024",
  },
  {
    id: 3,
    title: "Behind the Scenes: Cotswold Project",
    excerpt:
      "Take an exclusive look at our latest country house project in the heart of the Cotswolds.",
    category: "Projects",
    date: "March 5, 2024",
    image: "/images/journal-3.jpg",
    slug: "behind-scenes-cotswold",
  },
  {
    id: 4,
    title: "Choosing the Perfect Paint Color",
    excerpt:
      "Our guide to selecting paint colors that will stand the test of time in your home.",
    category: "Design Tips",
    date: "February 28, 2024",
    image: "/images/journal-4.jpg",
    slug: "choosing-perfect-paint-color",
  },
  {
    id: 5,
    title: "Interview with Artisan Furniture Maker",
    excerpt:
      "We speak with master craftsman about the art of bespoke furniture making.",
    category: "Interviews",
    date: "February 20, 2024",
    image: "/images/journal-5.jpg",
    slug: "interview-artisan-furniture",
  },
  {
    id: 6,
    title: "Sustainable Design Practices",
    excerpt:
      "How we incorporate sustainability into our design process without compromising on luxury.",
    category: "Sustainability",
    date: "February 15, 2024",
    image: "/images/journal-6.jpg",
    slug: "sustainable-design-practices",
  },
];

const categories = [
  "All",
  "Design Tips",
  "Trends",
  "Projects",
  "Interviews",
  "Sustainability",
];

export default function Journal() {
  return (
    <>
      <Head>
        <title>Journal | Your Brand</title>
        <meta
          name="description"
          content="Design inspiration, tips, and behind-the-scenes stories"
        />
      </Head>

      <main className={styles.main}>
        <Hero
          title="Journal"
          subtitle="Design inspiration and stories from our studio"
          backgroundImage="/images/hero-journal.jpg"
        />

        {/* Categories */}
        <section className={styles.categories}>
          <div className={styles.categoryList}>
            {categories.map((category) => (
              <button key={category} className={styles.categoryBtn}>
                {category}
              </button>
            ))}
          </div>
        </section>

        {/* Featured Article */}
        <section className={styles.featured}>
          <JournalCard article={articles[0]} featured={true} />
        </section>

        {/* Articles Grid */}
        <section className={styles.articles}>
          <div className={styles.articlesGrid}>
            {articles.slice(1).map((article) => (
              <JournalCard key={article.id} article={article} />
            ))}
          </div>
        </section>

        {/* Newsletter */}
        <section className={styles.newsletter}>
          <div className={styles.newsletterContent}>
            <span className={styles.label}>Stay Inspired</span>
            <h2 className={styles.newsletterTitle}>
              Subscribe to Our Newsletter
            </h2>
            <p className={styles.newsletterText}>
              Receive design inspiration, exclusive content, and updates
              directly to your inbox.
            </p>
            <form className={styles.newsletterForm}>
              <input
                type="email"
                placeholder="Enter your email address"
                className={styles.newsletterInput}
              />
              <button type="submit" className={styles.newsletterBtn}>
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </main>
    </>
  );
}
