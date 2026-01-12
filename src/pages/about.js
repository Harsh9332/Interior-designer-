import { useState } from "react";
import Head from "next/head";
import Image from "next/image";
import Hero from "@/components/Hero";
import OrnamentalFrame from "@/components/frames/OrnamentalFrame";
import styles from "@/styles/About.module.css";

// Luxury Interior Background Images
const LUXURY_IMAGES = {
  // Hero Section
  heroAbout:
    "/images/MASTER BEDROOM CAM 01.jpg",

  // Story Section Background
  storyBg:
    "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop",

  // Founder/CEO Portrait
  founder:
    "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop",

  // Philosophy Section Background
  philosophyBg:
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2000&auto=format&fit=crop",

  // Team Section Background
  teamBg:
    "https://images.unsplash.com/photo-1600607687644-c7171b42498b?q=80&w=2000&auto=format&fit=crop",
};

// Team Members Data
const team = [
  {
    name: "Emma Richardson",
    role: "Founder & Creative Director",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop",
    bio: "With over 20 years of experience in luxury interior design.",
  },
  {
    name: "James Cooper",
    role: "Senior Designer",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=800&auto=format&fit=crop",
    bio: "Specializing in contemporary and transitional design.",
  },
  {
    name: "Sophie Williams",
    role: "Project Manager",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&auto=format&fit=crop",
    bio: "Ensuring seamless delivery of every project.",
  },
  {
    name: "Oliver Bennett",
    role: "Lead Architect",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=800&auto=format&fit=crop",
    bio: "Creating innovative architectural solutions.",
  },
];

// Statistics Data
const stats = [
  { number: "500+", label: "Projects Completed" },
  { number: "20+", label: "Years Experience" },
  { number: "50+", label: "Awards Won" },
  { number: "100%", label: "Client Satisfaction" },
];

export default function About() {
  const [activeTeamMember, setActiveTeamMember] = useState(null);

  return (
    <>
      <Head>
        <title>About Us | Eleganti Luxury Design</title>
        <meta
          name="description"
          content="Learn about our award-winning luxury interior design studio. Creating timeless elegance since 2001."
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
          title="About Us"
          subtitle="Creating timeless interiors since 2001"
          backgroundImage={LUXURY_IMAGES.heroAbout}
        />

        {/* Story Section */}
        <section className={styles.story}>
          {/* Background Image */}
          <div className={styles.storyBg}>
            <Image
              src={LUXURY_IMAGES.storyBg}
              alt="Luxury Interior Background"
              fill
              sizes="100vw"
              style={{ objectFit: "cover" }}
              priority
              quality={90}
            />
          </div>
          <div className={styles.storyOverlay} />

          <div className={styles.storyContainer}>
            <div className={styles.storyContent}>
              <OrnamentalFrame theme="gold">
                <div className={styles.storyInner}>
                  <span className={styles.label}>Our Story</span>
                  <h2 className={styles.storyTitle}>Prashil Doshi</h2>
                  <div className={styles.titleDivider}>
                    <svg viewBox="0 0 100 10" fill="none">
                      <path
                        d="M0 5 Q 25 0, 50 5 T 100 5"
                        stroke="#b08d57"
                        strokeWidth="2"
                      />
                    </svg>
                  </div>
                  <div className={styles.storyText}>
                    <p>
                      Prashil Doshi is the visionary founder and creative
                      director behind Eleganti. With over 15 years of experience
                      in luxury interior design, he has transformed countless
                      spaces into works of art.
                    </p>
                    <p>
                      His design philosophy centers on creating timeless
                      elegance that reflects each client's unique personality.
                      Prashil believes that great design should not only be
                      beautiful but also functional and sustainable.
                    </p>
                    <p>
                      Having worked with prestigious clients across the globe,
                      Prashil brings a wealth of experience and an eye for
                      detail that sets Eleganti apart in the world of luxury
                      interior design.
                    </p>
                  </div>
                  <div className={styles.signature}>
                    <svg viewBox="0 0 200 60" className={styles.signatureSvg}>
                      <path
                        d="M10 40 Q 30 10, 60 35 T 120 30 Q 140 35, 160 25"
                        stroke="#1a1a1a"
                        strokeWidth="2"
                        fill="none"
                        strokeLinecap="round"
                      />
                    </svg>
                    <span>Prashil Doshi</span>
                  </div>
                </div>
              </OrnamentalFrame>
            </div>

            <div className={styles.storyImages}>
              <div className={styles.imageFrame}>
                <OrnamentalFrame theme="black">
                  <div className={styles.storyImageWrapper}>
                    <Image
                      src={LUXURY_IMAGES.founder}
                      alt="Prashil Doshi - Founder & Creative Director"
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      style={{ objectFit: "cover" }}
                      quality={90}
                    />
                  </div>
                </OrnamentalFrame>
              </div>
              <div className={styles.yearBadge}>
                <span className={styles.year}>2001</span>
                <span className={styles.yearText}>Established</span>
              </div>
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className={styles.stats}>
          <div className={styles.statsContainer}>
            {stats.map((stat, index) => (
              <div key={index} className={styles.statItem}>
                <span className={styles.statNumber}>{stat.number}</span>
                <span className={styles.statLabel}>{stat.label}</span>
                <div className={styles.statDivider} />
              </div>
            ))}
          </div>
        </section>

        {/* Philosophy Section */}
        <section className={styles.philosophy}>
          {/* Background Image */}
          <div className={styles.philosophyBg}>
            <Image
              src={LUXURY_IMAGES.philosophyBg}
              alt="Philosophy Background"
              fill
              sizes="100vw"
              style={{ objectFit: "cover" }}
              quality={90}
            />
          </div>
          <div className={styles.philosophyOverlay} />

          <div className={styles.philosophyContent}>
            <div className={styles.philosophyHeader}>
              <span className={styles.label}>Our Philosophy</span>
              <h2 className={styles.philosophyTitle}>Design Principles</h2>
              <p className={styles.philosophySubtitle}>
                Four pillars that define our approach to luxury interior design
              </p>
            </div>

            <div className={styles.principles}>
              <div className={styles.principle}>
                <div className={styles.principleIcon}>
                  <span className={styles.principleNumber}>01</span>
                </div>
                <h3>Timeless Elegance</h3>
                <p>
                  We create spaces that transcend trends, focusing on enduring
                  beauty and quality that stands the test of time.
                </p>
              </div>

              <div className={styles.principle}>
                <div className={styles.principleIcon}>
                  <span className={styles.principleNumber}>02</span>
                </div>
                <h3>Bespoke Solutions</h3>
                <p>
                  Every project is unique, tailored to reflect the individual
                  needs and aspirations of our discerning clients.
                </p>
              </div>

              <div className={styles.principle}>
                <div className={styles.principleIcon}>
                  <span className={styles.principleNumber}>03</span>
                </div>
                <h3>Exceptional Craft</h3>
                <p>
                  We collaborate with the finest artisans and craftsmen to
                  achieve unparalleled quality in every detail.
                </p>
              </div>

              <div className={styles.principle}>
                <div className={styles.principleIcon}>
                  <span className={styles.principleNumber}>04</span>
                </div>
                <h3>Sustainable Luxury</h3>
                <p>
                  We prioritize environmentally conscious materials and
                  practices without compromising on luxury.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className={styles.team}>
          {/* Background Image */}
          <div className={styles.teamBg}>
            <Image
              src={LUXURY_IMAGES.teamBg}
              alt="Team Background"
              fill
              sizes="100vw"
              style={{ objectFit: "cover" }}
              quality={90}
            />
          </div>
          <div className={styles.teamOverlay} />

          <div className={styles.teamContainer}>
            <div className={styles.sectionHeader}>
              <span className={styles.label}>Our Team</span>
              <h2 className={styles.sectionTitle}>Meet the Experts</h2>
              <p className={styles.sectionSubtitle}>
                A talented team of designers, architects, and project managers
                dedicated to excellence
              </p>
            </div>

            <div className={styles.teamGrid}>
              {team.map((member, index) => (
                <div
                  key={index}
                  className={`${styles.teamMember} ${
                    activeTeamMember === index ? styles.active : ""
                  }`}
                  onMouseEnter={() => setActiveTeamMember(index)}
                  onMouseLeave={() => setActiveTeamMember(null)}
                >
                  <div className={styles.memberImageWrapper}>
                    <div className={styles.memberImage}>
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 25vw"
                        style={{ objectFit: "cover" }}
                        quality={85}
                      />
                    </div>
                    <div className={styles.memberOverlay}>
                      <div className={styles.memberSocial}>
                        <a
                          href="#"
                          aria-label={`${member.name} LinkedIn`}
                          onClick={(e) => e.preventDefault()}
                        >
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                          >
                            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                          </svg>
                        </a>
                        <a
                          href="#"
                          aria-label={`${member.name} Email`}
                          onClick={(e) => e.preventDefault()}
                        >
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                          >
                            <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                          </svg>
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className={styles.memberInfo}>
                    <h3 className={styles.memberName}>{member.name}</h3>
                    <span className={styles.memberRole}>{member.role}</span>
                    <p className={styles.memberBio}>{member.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}