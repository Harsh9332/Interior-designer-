import Head from "next/head";
import Image from "next/image";
import Hero from "@/components/Hero";
import styles from "@/styles/About.module.css";

const team = [
  {
    name: "Emma Richardson",
    role: "Founder & Creative Director",
    image: "/images/team-1.jpg",
    bio: "With over 20 years of experience in luxury interior design.",
  },
  {
    name: "James Cooper",
    role: "Senior Designer",
    image: "/images/team-2.jpg",
    bio: "Specializing in contemporary and transitional design.",
  },
  {
    name: "Sophie Williams",
    role: "Project Manager",
    image: "/images/team-3.jpg",
    bio: "Ensuring seamless delivery of every project.",
  },
  {
    name: "Oliver Bennett",
    role: "Architect",
    image: "/images/team-4.jpg",
    bio: "Creating innovative architectural solutions.",
  },
];

const awards = [
  {
    year: "2024",
    title: "Best Luxury Interior Design",
    organization: "Design Awards",
  },
  {
    year: "2023",
    title: "Designer of the Year",
    organization: "Interior Excellence",
  },
  {
    year: "2023",
    title: "Best Country House Design",
    organization: "Home & Garden Awards",
  },
  {
    year: "2022",
    title: "Innovation in Design",
    organization: "Architecture Today",
  },
];

export default function About() {
  return (
    <>
      <Head>
        <title>About Us | Your Brand</title>
        <meta
          name="description"
          content="Learn about our award-winning design studio"
        />
      </Head>

      <main className={styles.main}>
        <Hero
          title="About Us"
          subtitle="Creating timeless interiors since 2001"
          backgroundImage="/images/hero-about.jpg"
        />

        {/* Story Section */}
        <section className={styles.story}>
          <div className={styles.storyContent}>
            <span className={styles.label}>Our Story</span>
            <h2 className={styles.storyTitle}>
              A Passion for Beautiful Design
            </h2>
            <div className={styles.storyText}>
              <p>
                Founded in 2001, our studio has grown from a small practice into
                an internationally recognized design house. We believe that
                great design has the power to transform lives.
              </p>
              <p>
                Our approach combines traditional craftsmanship with
                contemporary innovation, creating spaces that are both timeless
                and deeply personal. Every project tells a unique story,
                reflecting the personalities and aspirations of our clients.
              </p>
              <p>
                We work collaboratively with skilled artisans, architects, and
                craftspeople to deliver exceptional results. Our commitment to
                quality and attention to detail has earned us recognition from
                leading design publications worldwide.
              </p>
            </div>
          </div>
          <div className={styles.storyImages}>
            <div className={styles.storyImageLarge}>
              <Image
                src="/images/about-1.jpg"
                alt="Our Studio"
                fill
                style={{ objectFit: "cover" }}
              />
            </div>
            <div className={styles.storyImageSmall}>
              <Image
                src="/images/about-2.jpg"
                alt="Design Process"
                fill
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>
        </section>

        {/* Philosophy */}
        <section className={styles.philosophy}>
          <div className={styles.philosophyContent}>
            <span className={styles.label}>Our Philosophy</span>
            <h2 className={styles.philosophyTitle}>Design Principles</h2>
            <div className={styles.principles}>
              <div className={styles.principle}>
                <span className={styles.principleNumber}>01</span>
                <h3>Timeless Elegance</h3>
                <p>
                  We create spaces that transcend trends, focusing on enduring
                  beauty and quality.
                </p>
              </div>
              <div className={styles.principle}>
                <span className={styles.principleNumber}>02</span>
                <h3>Bespoke Solutions</h3>
                <p>
                  Every project is unique, tailored to reflect the individual
                  needs of our clients.
                </p>
              </div>
              <div className={styles.principle}>
                <span className={styles.principleNumber}>03</span>
                <h3>Exceptional Craft</h3>
                <p>
                  We collaborate with the finest artisans to achieve
                  unparalleled quality.
                </p>
              </div>
              <div className={styles.principle}>
                <span className={styles.principleNumber}>04</span>
                <h3>Sustainable Design</h3>
                <p>
                  We prioritize environmentally conscious materials and
                  practices.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className={styles.team}>
          <div className={styles.sectionHeader}>
            <span className={styles.label}>Our Team</span>
            <h2 className={styles.sectionTitle}>Meet the Experts</h2>
            <p className={styles.sectionSubtitle}>
              A talented team of designers, architects, and project managers
            </p>
          </div>
          <div className={styles.teamGrid}>
            {team.map((member, index) => (
              <div key={index} className={styles.teamMember}>
                <div className={styles.memberImage}>
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div className={styles.memberInfo}>
                  <h3 className={styles.memberName}>{member.name}</h3>
                  <span className={styles.memberRole}>{member.role}</span>
                  <p className={styles.memberBio}>{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Awards */}
        <section className={styles.awards}>
          <div className={styles.awardsContent}>
            <span className={styles.label}>Recognition</span>
            <h2 className={styles.awardsTitle}>Awards & Accolades</h2>
            <div className={styles.awardsList}>
              {awards.map((award, index) => (
                <div key={index} className={styles.awardItem}>
                  <span className={styles.awardYear}>{award.year}</span>
                  <div className={styles.awardDetails}>
                    <h3 className={styles.awardName}>{award.title}</h3>
                    <span className={styles.awardOrg}>
                      {award.organization}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Press */}
        <section className={styles.press}>
          <div className={styles.sectionHeader}>
            <span className={styles.label}>As Seen In</span>
            <h2 className={styles.sectionTitle}>Press & Publications</h2>
          </div>
          <div className={styles.pressLogos}>
            <div className={styles.pressLogo}>Architectural Digest</div>
            <div className={styles.pressLogo}>House & Garden</div>
            <div className={styles.pressLogo}>Elle Decor</div>
            <div className={styles.pressLogo}>Homes & Gardens</div>
            <div className={styles.pressLogo}>World of Interiors</div>
          </div>
        </section>
      </main>
    </>
  );
}
