import { useRouter } from "next/router";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import styles from "@/styles/JournalDetail.module.css";

// Mock data - in real app, fetch from API/database
const journalData = {
  "art-of-layering-textures": {
    title: "The Art of Layering Textures",
    category: "Design Tips",
    date: "March 15, 2024",
    readTime: "5 min read",
    author: "Emma Richardson",
    excerpt: "Discover how to create depth and interest in your interiors through the thoughtful layering of textures.",
    heroImage: "/images/journal-1.jpg",
    content: `
      <p>Texture is one of the most powerful tools in interior design, yet it's often overlooked in favor of color and pattern. When used skillfully, layering different textures can transform a flat, one-dimensional space into a rich, inviting environment that engages all the senses.</p>
      
      <h2>Understanding Texture in Design</h2>
      <p>Texture refers to both the actual feel of a surface (tactile texture) and how it appears to feel (visual texture). In interior design, we work with both types to create spaces that are not only beautiful to look at but also pleasant to touch and experience.</p>
      
      <p>The key to successful texture layering lies in creating contrast while maintaining harmony. This means combining smooth with rough, soft with hard, matte with glossy – all while ensuring the overall composition feels cohesive.</p>
      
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
    relatedArticles: ["spring-design-trends-2024", "choosing-perfect-paint-color"]
  },
  "spring-design-trends-2024": {
    title: "Spring Design Trends 2024",
    category: "Trends",
    date: "March 10, 2024",
    readTime: "7 min read",
    author: "James Cooper",
    excerpt: "Explore the key design trends shaping interiors this spring, from color palettes to material choices.",
    heroImage: "/images/journal-2.jpg",
    content: `
      <p>As we move into spring 2024, the interior design world is embracing a refreshing blend of optimism and sophistication. This season's trends reflect our collective desire for spaces that nurture well-being while maintaining timeless elegance.</p>
      
      <h2>Color: Warm Earth Tones Take Center Stage</h2>
      <p>This spring, we're seeing a shift away from cool grays toward warmer, more grounding earth tones. Terracotta, warm ochre, and sage green are leading the palette, often paired with creamy whites and soft beiges.</p>
      
      <p>These colors work beautifully in both traditional and contemporary settings, offering versatility that ensures longevity beyond the current season.</p>
      
      <h2>Materials: The Return of Natural Beauty</h2>
      <p>Natural materials are having a major moment. Travertine, with its distinctive pitted surface, is appearing in everything from coffee tables to bathroom vanities. Cane and rattan are being used in unexpected ways – not just for outdoor furniture, but for room dividers, lighting, and even kitchen cabinetry details.</p>
      
      <p>We're also seeing a renewed appreciation for imperfection in materials. Hand-thrown ceramics, live-edge wood, and naturally aged metals celebrate the beauty of irregularity and craftsmanship.</p>
      
      <h2>Furniture: Curves and Comfort</h2>
      <p>Furniture silhouettes are becoming softer and more organic. Curved sofas, round dining tables, and kidney-shaped coffee tables are replacing the angular forms that dominated recent years. This shift reflects our desire for comfort and a more relaxed approach to living.</p>
      
      <p>Modular furniture systems are also gaining popularity, offering flexibility for changing needs and smaller living spaces.</p>
      
      <h2>Lighting: Statement Pieces with Purpose</h2>
      <p>Lighting is being treated as sculpture, with oversized pendant lights and artistic table lamps serving as focal points. However, functionality remains paramount – we're seeing more integrated lighting solutions that provide both ambient and task lighting.</p>
      
      <p>Natural light is being maximized through sheer window treatments and strategically placed mirrors that bounce light throughout the space.</p>
    `,
    tags: ["Trends", "2024", "Color", "Materials", "Furniture"],
    relatedArticles: ["art-of-layering-textures", "sustainable-design-practices"]
  },
  "behind-scenes-cotswold": {
    title: "Behind the Scenes: Cotswold Project",
    category: "Projects",
    date: "March 5, 2024",
    readTime: "6 min read",
    author: "Sophie Williams",
    excerpt: "Take an exclusive look at our latest country house project in the heart of the Cotswolds.",
    heroImage: "/images/journal-3.jpg",
    content: `
      <p>Nestled in the rolling hills of the Cotswolds, this Georgian manor house presented both incredible opportunities and unique challenges. Our clients, a young family relocating from London, wanted to honor the building's 18th-century heritage while creating a comfortable, contemporary family home.</p>
      
      <h2>The Challenge</h2>
      <p>The house had been largely untouched for decades, which meant many original features were intact but in need of careful restoration. The layout, while grand, wasn't suited to modern family life, and the interiors felt dark and disconnected from the beautiful surrounding landscape.</p>
      
      <p>Our challenge was to respect the building's architectural integrity while making it work for a 21st-century family with three young children.</p>
      
      <h2>Our Approach</h2>
      <p>We began with extensive research into the house's history and original design. Working with conservation specialists, we developed a plan that would restore key period features while sensitively updating others for modern use.</p>
      
      <p>The color palette was inspired by the Cotswold landscape – warm honey tones, sage greens, and soft blues that change with the light throughout the day. We sourced many materials locally, including limestone from nearby quarries and oak from sustainably managed local forests.</p>
      
      <h2>Key Design Decisions</h2>
      <p>One of our boldest moves was opening up the ground floor to create better flow between the kitchen, dining, and living areas. We achieved this by removing a later Victorian addition and replacing it with a glazed link that floods the space with natural light.</p>
      
      <p>In the master bedroom, we discovered original hand-painted wallpaper hidden behind later additions. Our conservation team spent months carefully restoring it, and it now serves as the room's stunning focal point.</p>
      
      <h2>The Result</h2>
      <p>The finished home seamlessly blends period charm with contemporary comfort. The family now has spaces that work for their daily life while guests can appreciate the building's remarkable history. Most importantly, the house feels alive again – filled with laughter, light, and the warmth of family life.</p>
    `,
    tags: ["Projects", "Cotswolds", "Georgian", "Restoration", "Family Home"],
    relatedArticles: ["choosing-perfect-paint-color", "sustainable-design-practices"]
  },
  "choosing-perfect-paint-color": {
    title: "Choosing the Perfect Paint Color",
    category: "Design Tips",
    date: "February 28, 2024",
    readTime: "8 min read",
    author: "Emma Richardson",
    excerpt: "Our guide to selecting paint colors that will stand the test of time in your home.",
    heroImage: "/images/journal-4.jpg",
    content: `
      <p>Choosing paint colors is one of the most impactful decisions you'll make in your home, yet it's also one of the most daunting. With thousands of options available, how do you select colors that you'll love not just today, but for years to come?</p>
      
      <h2>Understanding Light</h2>
      <p>The most important factor in color selection is understanding how light affects color perception. Natural light changes throughout the day and seasons, while artificial light can dramatically alter how colors appear.</p>
      
      <p>North-facing rooms receive cooler, more consistent light, making them ideal for warmer paint colors. South-facing rooms get warm, bright light that can handle cooler tones. East-facing rooms are bright in the morning but cooler in the afternoon, while west-facing rooms are the opposite.</p>
      
      <h2>The 60-30-10 Rule</h2>
      <p>This classic design principle suggests using a dominant color for 60% of the space (usually walls), a secondary color for 30% (upholstery, curtains), and an accent color for 10% (accessories, artwork).</p>
      
      <p>When selecting your dominant wall color, choose something you can live with long-term. Save bolder choices for accent colors that can be easily changed.</p>
      
      <h2>Testing Colors Properly</h2>
      <p>Never choose a paint color based on a small chip alone. Purchase sample pots and paint large swatches (at least 2x2 feet) on different walls. Observe these samples at different times of day and under various lighting conditions.</p>
      
      <p>Live with your samples for at least a week before making a final decision. Colors that seem perfect initially might reveal undertones you don't love after extended observation.</p>
      
      <h2>Timeless Color Strategies</h2>
      <p>For longevity, consider these approaches:</p>
      
      <p><strong>Neutral Foundations:</strong> Use timeless neutrals as your base and add personality through furnishings and accessories.</p>
      
      <p><strong>Nature-Inspired Palettes:</strong> Colors found in nature – soft greens, warm browns, ocean blues – tend to feel fresh and relevant across decades.</p>
      
      <p><strong>Monochromatic Schemes:</strong> Using different shades of the same color creates sophisticated, cohesive spaces that never feel dated.</p>
      
      <h2>Common Mistakes to Avoid</h2>
      <p>Don't choose colors in isolation – consider how they'll work with your existing furnishings and architectural features. Avoid trendy colors for large surfaces, and remember that bold colors can be overwhelming in small spaces.</p>
      
      <p>Most importantly, trust your instincts. If a color makes you feel happy and comfortable, it's likely the right choice for your home.</p>
    `,
    tags: ["Paint", "Color", "Design Tips", "Interior Design"],
    relatedArticles: ["art-of-layering-textures", "spring-design-trends-2024"]
  },
  "interview-artisan-furniture": {
    title: "Interview with Artisan Furniture Maker",
    category: "Interviews",
    date: "February 20, 2024",
    readTime: "10 min read",
    author: "Oliver Bennett",
    excerpt: "We speak with master craftsman about the art of bespoke furniture making.",
    heroImage: "/images/journal-5.jpg",
    content: `
      <p>We recently had the pleasure of visiting the workshop of Thomas Hartwell, a master furniture maker whose bespoke pieces have graced some of our most prestigious projects. With over thirty years of experience, Thomas represents a dying breed of craftsmen who still create furniture entirely by hand.</p>
      
      <h2>The Journey to Mastery</h2>
      <p><em>"I started as an apprentice when I was sixteen,"</em> Thomas tells us, running his weathered hands over a piece of English oak. <em>"Back then, you learned by watching, by making mistakes, by understanding wood as a living material. There were no shortcuts."</em></p>
      
      <p>His workshop, tucked away in the Cotswold countryside, is a testament to traditional methods. Hand tools hang neatly on the walls, some passed down through generations of craftsmen. The air is thick with the scent of wood shavings and linseed oil.</p>
      
      <h2>The Philosophy of Handmade</h2>
      <p><em>"Every piece of wood has its own character, its own story,"</em> Thomas explains as he selects timber for a dining table. <em>"My job is to listen to what the wood wants to become, not force it into something it's not."</em></p>
      
      <p>This philosophy extends to every aspect of his work. Joints are cut by hand, surfaces are finished with traditional techniques, and each piece is designed to last for generations. <em>"I'm not making furniture for today,"</em> he says. <em>"I'm making heirlooms for families not yet born."</em></p>
      
      <h2>Collaboration with Designers</h2>
      <p>Thomas has worked with our studio on numerous projects, creating everything from kitchen cabinetry to statement dining tables. <em>"The best collaborations happen when designers understand the possibilities and limitations of handmade work,"</em> he notes.</p>
      
      <p><em>"Emma and her team always come with clear vision but remain open to suggestions. They understand that handmade pieces have subtle irregularities that give them soul – something you can never achieve with machine production."</em></p>
      
      <h2>The Future of Craftsmanship</h2>
      <p>Despite concerns about the future of traditional craftsmanship, Thomas remains optimistic. <em>"There's a growing appreciation for authentic, handmade objects. People are tired of disposable furniture. They want pieces with meaning, with story."</em></p>
      
      <p>He's currently training two young apprentices, passing on skills that have been refined over centuries. <em>"It's my responsibility to ensure these techniques survive. Every master craftsman is a library – when one dies, a whole world of knowledge disappears."</em></p>
      
      <h2>Advice for Homeowners</h2>
      <p><em>"Invest in fewer, better pieces,"</em> Thomas advises. <em>"A well-made table will serve your family for generations and actually become more beautiful with age and use. That's something you can't put a price on."</em></p>
      
      <p>As we leave his workshop, Thomas returns to his current project – a writing desk in burr walnut that will take three months to complete. In our fast-paced world, his dedication to slow, careful craftsmanship feels both radical and essential.</p>
    `,
    tags: ["Craftsmanship", "Furniture", "Interview", "Artisan", "Handmade"],
    relatedArticles: ["sustainable-design-practices", "behind-scenes-cotswold"]
  },
  "sustainable-design-practices": {
    title: "Sustainable Design Practices",
    category: "Sustainability",
    date: "February 15, 2024",
    readTime: "9 min read",
    author: "Sophie Williams",
    excerpt: "How we incorporate sustainability into our design process without compromising on luxury.",
    heroImage: "/images/journal-6.jpg",
    content: `
      <p>Sustainability in luxury interior design isn't about compromise – it's about making thoughtful choices that benefit both our clients and the planet. Over the past decade, we've developed practices that allow us to create beautiful, luxurious spaces while minimizing environmental impact.</p>
      
      <h2>Sustainable Material Selection</h2>
      <p>We prioritize materials with low environmental impact and high durability. Reclaimed wood, for instance, not only reduces demand for new timber but often has character and patina impossible to achieve with new materials.</p>
      
      <p>For stone surfaces, we source from local quarries when possible, reducing transportation emissions while supporting local economies. We also seek out suppliers who follow responsible extraction practices.</p>
      
      <h2>The Circular Design Approach</h2>
      <p>Rather than following a linear "take-make-dispose" model, we embrace circular design principles. This means considering the entire lifecycle of every element we specify – from production through use to eventual disposal or reuse.</p>
      
      <p>We design spaces that can adapt and evolve rather than requiring complete renovation when needs change. Modular furniture systems, flexible lighting schemes, and timeless color palettes all contribute to longevity.</p>
      
      <h2>Local Sourcing and Craftsmanship</h2>
      <p>Working with local artisans and suppliers reduces transportation emissions while supporting traditional crafts. Our Cotswold project featured limestone from nearby quarries, oak from local forests, and furniture made by craftsmen within fifty miles of the site.</p>
      
      <p>This approach also ensures better quality control and allows for closer relationships with makers who share our values.</p>
      
      <h2>Energy Efficiency Without Compromise</h2>
      <p>Sustainable design must address energy use. We integrate energy-efficient lighting, heating, and cooling systems from the earliest design stages, ensuring they enhance rather than compromise the aesthetic.</p>
      
      <p>Smart home systems allow precise control over energy use, while high-performance windows and insulation reduce demand for heating and cooling.</p>
      
      <h2>Vintage and Antique Integration</h2>
      <p>Incorporating vintage and antique pieces is one of the most sustainable design strategies. These pieces have already stood the test of time and often possess quality and character difficult to find in contemporary items.</p>
      
      <p>We work with specialist dealers and restoration experts to source and refurbish pieces that become focal points in our designs.</p>
      
      <h2>Client Education</h2>
      <p>Sustainability is most effective when clients understand and embrace the principles. We educate our clients about the benefits of sustainable choices – not just environmental, but also economic and aesthetic.</p>
      
      <p>A well-made, sustainable interior often costs less over time due to durability and timeless appeal. It's an investment in both the home and the future.</p>
      
      <h2>Measuring Impact</h2>
      <p>We track the environmental impact of our projects through carbon footprint calculations and waste reduction metrics. This data helps us continuously improve our practices and demonstrate the real benefits of sustainable design.</p>
      
      <p>Sustainability isn't a destination but a journey of continuous improvement. Each project teaches us new ways to reduce impact while creating spaces our clients will love for decades to come.</p>
    `,
    tags: ["Sustainability", "Environment", "Luxury Design", "Circular Design"],
    relatedArticles: ["interview-artisan-furniture", "behind-scenes-cotswold"]
  }
};

export default function JournalDetail() {
  const router = useRouter();
  const { slug } = router.query;

  // Get article data (fallback to first article for demo)
  const article = journalData[slug] || journalData["art-of-layering-textures"];

  return (
    <>
      <Head>
        <title>{article.title} | ELEGANTI Journal</title>
        <meta name="description" content={article.excerpt} />
      </Head>

      <main className={styles.main}>
        {/* Hero */}
        <section className={styles.hero}>
          <div className={styles.heroImage}>
            <Image
              src={article.heroImage}
              alt={article.title}
              fill
              style={{ objectFit: "cover" }}
              priority
            />
          </div>
          <div className={styles.heroOverlay}>
            <div className={styles.heroContent}>
              <span className={styles.category}>{article.category}</span>
              <h1 className={styles.title}>{article.title}</h1>
              <div className={styles.meta}>
                <span>{article.date}</span>
                <span>•</span>
                <span>{article.readTime}</span>
                <span>•</span>
                <span>By {article.author}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Article Content */}
        <section className={styles.content}>
          <div className={styles.contentContainer}>
            <div className={styles.articleContent}>
              <div 
                className={styles.prose}
                dangerouslySetInnerHTML={{ __html: article.content }}
              />
              
              {/* Tags */}
              <div className={styles.tags}>
                {article.tags.map((tag, index) => (
                  <span key={index} className={styles.tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Related Articles */}
        <section className={styles.related}>
          <div className={styles.relatedContainer}>
            <h2>Related Articles</h2>
            <div className={styles.relatedGrid}>
              {article.relatedArticles.map((relatedSlug, index) => {
                const relatedArticle = journalData[relatedSlug];
                return (
                  <Link 
                    key={index} 
                    href={`/journal/${relatedSlug}`}
                    className={styles.relatedCard}
                  >
                    <div className={styles.relatedImage}>
                      <Image
                        src={relatedArticle.heroImage}
                        alt={relatedArticle.title}
                        fill
                        style={{ objectFit: "cover" }}
                      />
                    </div>
                    <div className={styles.relatedContent}>
                      <span className={styles.relatedCategory}>
                        {relatedArticle.category}
                      </span>
                      <h3>{relatedArticle.title}</h3>
                      <p>{relatedArticle.excerpt}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Navigation */}
        <section className={styles.navigation}>
          <Link href="/journal" className={styles.backLink}>
            <span className={styles.arrow}>←</span>
            Back to Journal
          </Link>
        </section>
      </main>
    </>
  );
}