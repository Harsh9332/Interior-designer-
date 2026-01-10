import { useRouter } from "next/router";
import { useState } from "react";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import OrnamentalFrame from "@/components/frames/OrnamentalFrame";
import styles from "@/styles/JournalDetail.module.css";

// Luxury Interior Background Images
const LUXURY_IMAGES = {
  contentBg:
    "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop",
  relatedBg:
    "https://images.unsplash.com/photo-1600607687644-c7171b42498b?q=80&w=2000&auto=format&fit=crop",
  quoteBg:
    "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2000&auto=format&fit=crop",
};

// Mock article data with Unsplash images
const journalData = {
  "art-of-layering-textures": {
    title: "The Art of Layering Textures",
    category: "Design Tips",
    date: "March 15, 2024",
    readTime: "5 min read",
    author: {
      name: "Emma Richardson",
      role: "Creative Director",
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
    },
    excerpt:
      "Discover how to create depth and interest in your interiors through the thoughtful layering of textures.",
    heroImage:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2000&auto=format&fit=crop",
    content: `
      <p>Texture is one of the most powerful tools in interior design, yet it's often overlooked in favor of color and pattern. When used skillfully, layering different textures can transform a flat, one-dimensional space into a rich, inviting environment that engages all the senses.</p>
      
      <h2>Understanding Texture in Design</h2>
      <p>Texture refers to both the actual feel of a surface (tactile texture) and how it appears to feel (visual texture). In interior design, we work with both types to create spaces that are not only beautiful to look at but also pleasant to touch and experience.</p>
      
      <p>The key to successful texture layering lies in creating contrast while maintaining harmony. This means combining smooth with rough, soft with hard, matte with glossy – all while ensuring the overall composition feels cohesive.</p>
      
      <blockquote>"Texture is the soul of a room. It's what makes you want to reach out and touch, to sit down and stay awhile."</blockquote>
      
      <h2>Essential Texture Categories</h2>
      <p>When planning your texture palette, consider these fundamental categories:</p>
      
      <p><strong>Natural Textures:</strong> Wood grain, stone, leather, wool, linen, and jute bring organic warmth and authenticity to any space.</p>
      
      <p><strong>Manufactured Textures:</strong> Glass, metal, ceramics, and synthetic fabrics offer precision and contemporary appeal.</p>
      
      <p><strong>Soft Textures:</strong> Velvet, cashmere, fur, and plush fabrics add comfort and luxury.</p>
      
      <p><strong>Hard Textures:</strong> Marble, concrete, steel, and lacquered surfaces provide structure and sophistication.</p>
      
      <h2>Practical Application Tips</h2>
      <p>Start with your largest surfaces – walls, floors, and major furniture pieces. These form the foundation of your texture story. Then layer in medium-scale textures through upholstery, window treatments, and area rugs. Finally, add small-scale textural details through accessories, throws, and decorative objects.</p>
      
      <p>Remember that lighting plays a crucial role in how textures are perceived. Side lighting enhances texture by creating shadows that emphasize surface variations, while direct overhead lighting can flatten textural interest.</p>
    `,
    tags: ["Texture", "Interior Design", "Design Tips", "Styling"],
    relatedArticles: [
      "spring-design-trends-2024",
      "choosing-perfect-paint-color",
    ],
  },
  "spring-design-trends-2024": {
    title: "Spring Design Trends 2024",
    category: "Trends",
    date: "March 10, 2024",
    readTime: "7 min read",
    author: {
      name: "James Cooper",
      role: "Senior Designer",
      image:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400&auto=format&fit=crop",
    },
    excerpt:
      "Explore the key design trends shaping interiors this spring, from color palettes to material choices.",
    heroImage:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2000&auto=format&fit=crop",
    content: `
      <p>As we move into spring 2024, the interior design world is embracing a refreshing blend of optimism and sophistication. This season's trends reflect our collective desire for spaces that nurture well-being while maintaining timeless elegance.</p>
      
      <h2>Color: Warm Earth Tones Take Center Stage</h2>
      <p>This spring, we're seeing a shift away from cool grays toward warmer, more grounding earth tones. Terracotta, warm ochre, and sage green are leading the palette, often paired with creamy whites and soft beiges.</p>
      
      <blockquote>"Color is the first thing people notice about a space. It sets the mood, tells a story, and creates an emotional connection."</blockquote>
      
      <h2>Materials: The Return of Natural Beauty</h2>
      <p>Natural materials are having a major moment. Travertine, with its distinctive pitted surface, is appearing in everything from coffee tables to bathroom vanities. Cane and rattan are being used in unexpected ways.</p>
      
      <p>We're also seeing a renewed appreciation for imperfection in materials. Hand-thrown ceramics, live-edge wood, and naturally aged metals celebrate the beauty of irregularity and craftsmanship.</p>
    `,
    tags: ["Trends", "2024", "Color", "Materials", "Furniture"],
    relatedArticles: [
      "art-of-layering-textures",
      "sustainable-design-practices",
    ],
  },
  "choosing-perfect-paint-color": {
    title: "Choosing the Perfect Paint Color",
    category: "Design Tips",
    date: "February 28, 2024",
    readTime: "8 min read",
    author: {
      name: "Emma Richardson",
      role: "Creative Director",
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
    },
    excerpt:
      "Our guide to selecting paint colors that will stand the test of time in your home.",
    heroImage:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2000&auto=format&fit=crop",
    content: `
      <p>Choosing paint colors is one of the most impactful decisions you'll make in your home, yet it's also one of the most daunting. With thousands of options available, how do you select colors that you'll love not just today, but for years to come?</p>
      
      <h2>Understanding Light</h2>
      <p>The most important factor in color selection is understanding how light affects color perception. Natural light changes throughout the day and seasons, while artificial light can dramatically alter how colors appear.</p>
      
      <blockquote>"Paint color is never just about the color itself. It's about how light dances across the surface throughout the day."</blockquote>
      
      <h2>The 60-30-10 Rule</h2>
      <p>This classic design principle suggests using a dominant color for 60% of the space, a secondary color for 30%, and an accent color for 10%.</p>
    `,
    tags: ["Paint", "Color", "Design Tips", "Interior Design"],
    relatedArticles: ["art-of-layering-textures", "spring-design-trends-2024"],
  },
  "sustainable-design-practices": {
    title: "Sustainable Design Practices",
    category: "Sustainability",
    date: "February 15, 2024",
    readTime: "9 min read",
    author: {
      name: "Sophie Williams",
      role: "Project Manager",
      image:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop",
    },
    excerpt:
      "How we incorporate sustainability into our design process without compromising on luxury.",
    heroImage:
      "https://images.unsplash.com/photo-1600566753151-384129cf4e3e?q=80&w=2000&auto=format&fit=crop",
    content: `
      <p>Sustainability in luxury interior design isn't about compromise – it's about making thoughtful choices that benefit both our clients and the planet.</p>
      
      <h2>Sustainable Material Selection</h2>
      <p>We prioritize materials with low environmental impact and high durability. Reclaimed wood, for instance, not only reduces demand for new timber but often has character impossible to achieve with new materials.</p>
      
      <blockquote>"True luxury means creating beauty that doesn't cost the earth."</blockquote>
    `,
    tags: ["Sustainability", "Environment", "Luxury Design", "Circular Design"],
    relatedArticles: ["spring-design-trends-2024", "art-of-layering-textures"],
  },
};

export default function JournalDetail() {
  const router = useRouter();
  const { slug } = router.query;
  const [shareOpen, setShareOpen] = useState(false);

  // Get article data
  const article = journalData[slug] || journalData["art-of-layering-textures"];

  if (!article) {
    return <div className={styles.loading}>Loading...</div>;
  }

  return (
    <>
      <Head>
        <title>{article.title} | Eleganti Journal</title>
        <meta name="description" content={article.excerpt} />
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
              src={article.heroImage}
              alt={article.title}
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
              <span className={styles.category}>{article.category}</span>
              <h1 className={styles.title}>{article.title}</h1>
              <div className={styles.titleDivider}>
                <svg viewBox="0 0 150 10" fill="none">
                  <path
                    d="M0 5 Q 37.5 0, 75 5 T 150 5"
                    stroke="white"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <div className={styles.meta}>
                <span className={styles.metaItem}>
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z" />
                  </svg>
                  {article.date}
                </span>
                <span className={styles.metaDot}>•</span>
                <span className={styles.metaItem}>
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z" />
                    <path d="M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
                  </svg>
                  {article.readTime}
                </span>
              </div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className={styles.scrollIndicator}>
            <div className={styles.scrollMouse}>
              <div className={styles.scrollWheel} />
            </div>
            <span>Read Article</span>
          </div>
        </section>

        {/* Content Section */}
        <section className={styles.content}>
          <div className={styles.contentBg}>
            <Image
              src={LUXURY_IMAGES.contentBg}
              alt="Content Background"
              fill
              sizes="100vw"
              style={{ objectFit: "cover" }}
              quality={90}
            />
          </div>
          <div className={styles.contentOverlay} />

          <div className={styles.contentContainer}>
            <div className={styles.contentGrid}>
              {/* Sidebar */}
              <aside className={styles.sidebar}>
                <div className={styles.sidebarSticky}>
                  {/* Author Card */}
                  <OrnamentalFrame theme="gold">
                    <div className={styles.authorCard}>
                      <div className={styles.authorImage}>
                        <Image
                          src={article.author.image}
                          alt={article.author.name}
                          fill
                          sizes="150px"
                          style={{ objectFit: "cover" }}
                        />
                      </div>
                      <h3 className={styles.authorName}>
                        {article.author.name}
                      </h3>
                      <span className={styles.authorRole}>
                        {article.author.role}
                      </span>
                    </div>
                  </OrnamentalFrame>

                  {/* Share Buttons */}
                  <div className={styles.shareSection}>
                    <h4 className={styles.shareTitle}>Share Article</h4>
                    <div className={styles.shareButtons}>
                      <button
                        className={styles.shareBtn}
                        aria-label="Share on Facebook"
                      >
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                        </svg>
                      </button>
                      <button
                        className={styles.shareBtn}
                        aria-label="Share on Twitter"
                      >
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
                        </svg>
                      </button>
                      <button
                        className={styles.shareBtn}
                        aria-label="Share on Pinterest"
                      >
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2C6.48 2 2 6.48 2 12c0 4.18 2.61 7.75 6.29 9.21-.09-.79-.16-2.01.04-2.87.17-.78 1.16-4.93 1.16-4.93s-.3-.59-.3-1.47c0-1.38.8-2.41 1.8-2.41.85 0 1.26.64 1.26 1.4 0 .86-.54 2.14-.83 3.33-.24.99.5 1.8 1.48 1.8 1.77 0 3.14-1.87 3.14-4.56 0-2.38-1.71-4.05-4.15-4.05-2.83 0-4.49 2.12-4.49 4.31 0 .85.33 1.77.74 2.27.08.1.09.19.07.29-.07.32-.25 1.02-.28 1.16-.04.19-.14.23-.33.14-1.24-.58-2.01-2.39-2.01-3.85 0-3.14 2.28-6.02 6.58-6.02 3.45 0 6.14 2.46 6.14 5.75 0 3.43-2.16 6.19-5.16 6.19-1.01 0-1.95-.52-2.28-1.14 0 0-.5 1.9-.62 2.37-.22.87-.83 1.96-1.23 2.62.93.29 1.91.44 2.93.44 5.52 0 10-4.48 10-10S17.52 2 12 2z" />
                        </svg>
                      </button>
                      <button
                        className={styles.shareBtn}
                        aria-label="Copy link"
                      >
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
                          <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </aside>

              {/* Main Content */}
              <article className={styles.articleContent}>
                <OrnamentalFrame theme="black">
                  <div className={styles.articleInner}>
                    <div
                      className={styles.prose}
                      dangerouslySetInnerHTML={{ __html: article.content }}
                    />

                    {/* Tags */}
                    <div className={styles.tags}>
                      <h4 className={styles.tagsTitle}>Tags</h4>
                      <div className={styles.tagsList}>
                        {article.tags.map((tag, index) => (
                          <span key={index} className={styles.tag}>
                            <span className={styles.tagIcon}>#</span>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </OrnamentalFrame>
              </article>
            </div>
          </div>
        </section>

        {/* Related Articles Section */}
        <section className={styles.related}>
          <div className={styles.relatedBg}>
            <Image
              src={LUXURY_IMAGES.relatedBg}
              alt="Related Background"
              fill
              sizes="100vw"
              style={{ objectFit: "cover" }}
              quality={90}
            />
          </div>
          <div className={styles.relatedOverlay} />

          <div className={styles.relatedContainer}>
            <div className={styles.relatedHeader}>
              <span className={styles.label}>Continue Reading</span>
              <h2 className={styles.relatedTitle}>Related Articles</h2>
              <div className={styles.relatedDivider}>
                <svg viewBox="0 0 100 10" fill="none">
                  <path
                    d="M0 5 Q 25 0, 50 5 T 100 5"
                    stroke="#1a1a1a"
                    strokeWidth="2"
                  />
                </svg>
              </div>
            </div>

            <div className={styles.relatedGrid}>
              {article.relatedArticles.map((relatedSlug, index) => {
                const relatedArticle = journalData[relatedSlug];
                return (
                  <Link
                    key={index}
                    href={`/journal/${relatedSlug}`}
                    className={styles.relatedCard}
                  >
                    <div className={styles.relatedImageWrapper}>
                      <div className={styles.relatedImage}>
                        <Image
                          src={relatedArticle.heroImage}
                          alt={relatedArticle.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          style={{ objectFit: "cover" }}
                        />
                      </div>
                      <div className={styles.relatedBadge}>
                        <span>{relatedArticle.category}</span>
                      </div>
                    </div>
                    <div className={styles.relatedContent}>
                      <h3 className={styles.relatedCardTitle}>
                        {relatedArticle.title}
                      </h3>
                      <p className={styles.relatedExcerpt}>
                        {relatedArticle.excerpt}
                      </p>
                      <div className={styles.relatedMeta}>
                        <span>{relatedArticle.date}</span>
                        <span className={styles.metaDot}>•</span>
                        <span>{relatedArticle.readTime}</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Navigation Section */}
        <section className={styles.navigation}>
          <div className={styles.navigationContainer}>
            <Link href="/journal" className={styles.backLink}>
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
              </svg>
              <span>Back to Journal</span>
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
