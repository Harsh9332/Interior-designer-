import { useState } from "react";
import Head from "next/head";
import Image from "next/image";
import Hero from "@/components/Hero";
import styles from "@/styles/Contact.module.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    location: "",
    budget: "",
    timeline: "",
    message: "",
    hearAbout: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Handle form submission
  };

  return (
    <>
      <Head>
        <title>Contact | Your Brand</title>
        <meta name="description" content="Get in touch with our design team" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap" rel="stylesheet" />
      </Head>

      <main className={styles.main}>
        <Hero
          title="Contact Us"
          subtitle="We'd love to hear from you"
          backgroundImage="/images/hero-contact.jpg"
        />

        {/* Contact Info */}
        <section className={styles.contactInfo}>
          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <h3>Studio</h3>
              <p>
                123 Design Street
                <br />
                Mayfair, London
                <br />
                W1K 1AB
              </p>
            </div>
            <div className={styles.infoItem}>
              <h3>Contact</h3>
              <p>
                <a href="tel:+441234567890">+44 (0) 123 456 7890</a>
                <br />
                <a href="mailto:hello@yourbrand.com">hello@yourbrand.com</a>
              </p>
            </div>
            <div className={styles.infoItem}>
              <h3>Hours</h3>
              <p>
                Monday – Friday
                <br />
                9:00 AM – 6:00 PM
              </p>
            </div>
            <div className={styles.infoItem}>
              <h3>Follow</h3>
              <div className={styles.social}>
                <a href="#" target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
                <a href="#" target="_blank" rel="noopener noreferrer">
                  Pinterest
                </a>
                <a href="#" target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section className={styles.contactForm}>
          <div className={styles.formContainer}>
            <div className={styles.formHeader}>
              <span className={styles.label}>Get In Touch</span>
              <h2 className={styles.formTitle}>Start Your Project</h2>
              <p className={styles.formSubtitle}>
                Complete the form below and a member of our team will be in
                touch to discuss your project.
              </p>
            </div>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formGrid}>
                <div className={styles.formGroup}>
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="projectType">Project Type *</label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select...</option>
                    <option value="full-design">Full Interior Design</option>
                    <option value="room-design">Single Room Design</option>
                    <option value="consultation">Consultation Only</option>
                    <option value="new-build">New Build</option>
                    <option value="renovation">Renovation</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="location">Property Location *</label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                    placeholder="City, Country"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="budget">Approximate Budget</label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                  >
                    <option value="">Select...</option>
                    <option value="50-100k">£50,000 - £100,000</option>
                    <option value="100-250k">£100,000 - £250,000</option>
                    <option value="250-500k">£250,000 - £500,000</option>
                    <option value="500k+">£500,000+</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="timeline">Ideal Timeline</label>
                  <select
                    id="timeline"
                    name="timeline"
                    value={formData.timeline}
                    onChange={handleChange}
                  >
                    <option value="">Select...</option>
                    <option value="asap">As soon as possible</option>
                    <option value="3-6months">3-6 months</option>
                    <option value="6-12months">6-12 months</option>
                    <option value="12months+">12 months+</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="hearAbout">How did you hear about us?</label>
                  <select
                    id="hearAbout"
                    name="hearAbout"
                    value={formData.hearAbout}
                    onChange={handleChange}
                  >
                    <option value="">Select...</option>
                    <option value="referral">Referral</option>
                    <option value="instagram">Instagram</option>
                    <option value="pinterest">Pinterest</option>
                    <option value="press">Press/Publication</option>
                    <option value="google">Google Search</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                  <label htmlFor="message">Tell us about your project *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    required
                    placeholder="Please share details about your property, design aspirations, and any specific requirements..."
                  />
                </div>
              </div>

              <button type="submit" className={styles.submitBtn}>
                Submit Enquiry
              </button>
            </form>
          </div>
        </section>

        {/* Map */}
        <section className={styles.map}>
          <div className={styles.mapContainer}>
            <Image
              src="/images/map-placeholder.jpg"
              alt="Our Location"
              fill
              style={{ objectFit: "cover" }}
            />
            <div className={styles.mapOverlay}>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.mapLink}
              >
                View on Google Maps
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
