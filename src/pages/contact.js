import { useState, useEffect } from "react";
import Head from "next/head";
import Image from "next/image";
import Hero from "@/components/Hero";
import OrnamentalFrame from "@/components/frames/OrnamentalFrame";
import styles from "@/styles/Contact.module.css";

const LUXURY_IMAGES = {
  // Hero - Grand luxury hotel lobby
  heroContact: "/images/WhatsApp Image 2026-01-08 at 9.54.17 AM.jpeg",

  // Contact Info Section - Elegant marble and gold
  marbleGold: "/images/bg/download.jpg",

  // Form Section Background - Dark luxury interior
  darkLuxury: "/images/LIVING ROOM CAM 01 .jpg",

  // Testimonial Side - Luxury living room with chandelier
  testimonialBg: "/images/KITCHEN VIEW 01.jpg",

  // Form Side - Light luxury interior
  lightLuxury: "/images/MASTER BATHROOM 001.jpg",
};

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Here you would normally send data to your backend
    console.log("Form submitted:", formData);

    setIsSubmitting(false);
    setIsSubmitted(true);

    // Reset form after 5 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: "",
        email: "",
        projectType: "",
        message: "",
      });
    }, 5000);
  };

  return (
    <>
      <Head>
        <title>Contact Us | Luxury Interior Design</title>
        <meta
          name="description"
          content="Get in touch with our luxury interior design studio. Transform your space into a masterpiece."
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
          title="Contact Us"
          subtitle="We'd love to hear from you"
          backgroundImage={LUXURY_IMAGES.heroContact}
        />

        {/* Contact Info Section with Gold Frame */}
        <section
          className={`${styles.contactInfo} ${isVisible ? styles.fadeIn : ""}`}
        >
          {/* Background Image */}
          <div className={styles.bgImage}>
            <Image
              src={LUXURY_IMAGES.marbleGold}
              alt="Luxury Marble Interior Background"
              fill
              sizes="100vw"
              style={{ objectFit: "cover" }}
              priority
              quality={90}
            />
          </div>

          {/* Overlay */}
          <div className={styles.overlayLight} />

          {/* Floating Decorative Elements */}
          <div className={styles.floatingElements}>
            <div
              className={styles.floatingDot}
              style={{ top: "20%", left: "10%", animationDelay: "0s" }}
            />
            <div
              className={styles.floatingDot}
              style={{ top: "60%", right: "15%", animationDelay: "2s" }}
            />
            <div
              className={styles.floatingDot}
              style={{ bottom: "30%", left: "20%", animationDelay: "4s" }}
            />
            <div
              className={styles.floatingDot}
              style={{ top: "40%", right: "25%", animationDelay: "1s" }}
            />
            <div
              className={styles.floatingDot}
              style={{ bottom: "15%", right: "30%", animationDelay: "3s" }}
            />
          </div>

          <div className={styles.container}>
            <OrnamentalFrame theme="gold">
              <div className={styles.infoContent}>
                {/* Header */}
                <div className={styles.header}>
                  <span className={styles.label}>Get In Touch</span>
                  <h2 className={styles.title}>Visit Our Studio</h2>
                  <div className={styles.titleUnderline}>
                    <svg
                      viewBox="0 0 100 10"
                      className={styles.underlineSvg}
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M0 5 Q 25 0, 50 5 T 100 5"
                        stroke="#b08d57"
                        strokeWidth="2"
                      />
                    </svg>
                  </div>
                </div>

                {/* Info Grid */}
                <div className={styles.grid}>
                  {/* Location */}
                  <div className={`${styles.item} ${styles.itemHover}`}>
                    <div className={styles.iconWrapper}>
                      <svg
                        className={styles.icon}
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                      </svg>
                    </div>
                    <h3>Studio Location</h3>
                    <p>
                      123 Design Street
                      <br />
                      Mayfair, London
                      <br />
                      W1K 1AB, United Kingdom
                    </p>
                  </div>

                  {/* Contact */}
                  <div className={`${styles.item} ${styles.itemHover}`}>
                    <div className={styles.iconWrapper}>
                      <svg
                        className={styles.icon}
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                      </svg>
                    </div>
                    <h3>Contact Details</h3>
                    <p>
                      <a href="tel:+441234567890">+44 (0) 123 456 7890</a>
                      <br />
                      <a href="mailto:hello@luxurydesign.com">
                        hello@luxurydesign.com
                      </a>
                    </p>
                  </div>

                  {/* Hours */}
                  <div className={`${styles.item} ${styles.itemHover}`}>
                    <div className={styles.iconWrapper}>
                      <svg
                        className={styles.icon}
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z" />
                        <path d="M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
                      </svg>
                    </div>
                    <h3>Business Hours</h3>
                    <p>
                      Monday – Friday
                      <br />
                      9:00 AM – 6:00 PM
                      <br />
                      <span style={{ fontSize: "0.9rem", opacity: 0.8 }}>
                        (By Appointment)
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </OrnamentalFrame>
          </div>
        </section>

        {/* Form Section with Testimonial */}
        <section className={styles.contactForm}>
          {/* Background Image */}
          <div className={styles.bgImage}>
            <Image
              src={LUXURY_IMAGES.darkLuxury}
              alt="Luxury Dark Interior Background"
              fill
              sizes="100vw"
              style={{ objectFit: "cover" }}
              quality={90}
            />
          </div>
          <div className={styles.overlayDark} />

          <div className={styles.formWrapper}>
            {/* Left Side - Testimonial */}
            <div className={styles.imageSide}>
              <Image
                src={LUXURY_IMAGES.testimonialBg}
                alt="Luxury Living Room Interior"
                fill
                sizes="50vw"
                style={{ objectFit: "cover" }}
                priority
                quality={90}
              />
              <div className={styles.imageOverlay}>
                <div className={styles.frameContainer}>
                  <OrnamentalFrame theme="white">
                    <blockquote className={styles.quote}>
                      <div className={styles.quoteIcon}>
                        <svg viewBox="0 0 100 100" fill="currentColor">
                          <path d="M20 40c0-11 9-20 20-20v10c-5.5 0-10 4.5-10 10v5h15v30H20V40zm40 0c0-11 9-20 20-20v10c-5.5 0-10 4.5-10 10v5h15v30H60V40z" />
                        </svg>
                      </div>
                      "They transformed our vision into a stunning reality. The
                      attention to detail and luxury finishes exceeded all
                      expectations."
                      <cite>
                        <span className={styles.authorLine}></span>
                        Sarah Mitchell
                        <span className={styles.authorLocation}>
                          London, UK
                        </span>
                      </cite>
                    </blockquote>
                  </OrnamentalFrame>
                </div>
              </div>
            </div>

            {/* Right Side - Form */}
            <div className={styles.formSide}>
              <div className={styles.bgImage}>
                <Image
                  src={LUXURY_IMAGES.lightLuxury}
                  alt="Elegant Interior Design Background"
                  fill
                  sizes="50vw"
                  style={{ objectFit: "cover" }}
                  quality={90}
                />
              </div>
              <div className={styles.overlayLight} />

              <div className={styles.formInner}>
                <OrnamentalFrame theme="black">
                  <div className={styles.formContent}>
                    {/* Form Header */}
                    <div className={styles.header}>
                      <span className={styles.label}>Start Your Journey</span>
                      <h2 className={styles.title}>Begin Your Project</h2>
                      <div className={styles.titleUnderline}>
                        <svg
                          viewBox="0 0 100 10"
                          className={styles.underlineSvg}
                          fill="none"
                        >
                          <path
                            d="M0 5 Q 25 0, 50 5 T 100 5"
                            stroke="#1a1a1a"
                            strokeWidth="2"
                          />
                        </svg>
                      </div>
                    </div>

                    {/* Success Message */}
                    {isSubmitted ? (
                      <div
                        className={`${styles.success} ${styles.successAnimation}`}
                      >
                        <div className={styles.successIcon}>
                          <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                          </svg>
                        </div>
                        <h3>Thank You!</h3>
                        <p>
                          We've received your enquiry and will be in touch
                          shortly to discuss your luxury design project.
                        </p>
                        <div className={styles.successDeco}>
                          <svg viewBox="0 0 100 20" fill="none">
                            <path
                              d="M0 10 L20 10 M25 5 L30 10 L25 15 M35 10 L55 10 M60 5 L65 10 L60 15 M70 10 L90 10"
                              stroke="#b08d57"
                              strokeWidth="2"
                              strokeLinecap="round"
                            />
                          </svg>
                        </div>
                      </div>
                    ) : (
                      // Contact Form
                      <form onSubmit={handleSubmit} className={styles.form}>
                        {/* Full Name */}
                        <div className={styles.inputGroup}>
                          <label htmlFor="name">Full Name</label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            className={styles.inputField}
                            placeholder="John Doe"
                          />
                        </div>

                        {/* Email */}
                        <div className={styles.inputGroup}>
                          <label htmlFor="email">Email Address</label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            className={styles.inputField}
                            placeholder="john@example.com"
                          />
                        </div>

                        {/* Project Type */}
                        <div className={styles.inputGroup}>
                          <label htmlFor="projectType">Project Type</label>
                          <select
                            id="projectType"
                            name="projectType"
                            value={formData.projectType}
                            onChange={handleChange}
                            className={styles.inputField}
                            required
                          >
                            <option value="">
                              Select your project type...
                            </option>
                            <option value="full">Full Home Design</option>
                            <option value="room">Single Room Redesign</option>
                            <option value="commercial">Commercial Space</option>
                            <option value="consultation">
                              Design Consultation
                            </option>
                            <option value="renovation">
                              Renovation Project
                            </option>
                          </select>
                        </div>

                        {/* Message */}
                        <div className={styles.inputGroup}>
                          <label htmlFor="message">Your Message</label>
                          <textarea
                            id="message"
                            name="message"
                            rows={5}
                            required
                            value={formData.message}
                            onChange={handleChange}
                            className={styles.inputField}
                            placeholder="Tell us about your vision and design requirements..."
                          />
                        </div>

                        {/* Submit Button */}
                        <button
                          type="submit"
                          className={`${styles.btn} ${
                            isSubmitting ? styles.btnLoading : ""
                          }`}
                          disabled={isSubmitting}
                        >
                          <span className={styles.btnText}>
                            {isSubmitting ? "Sending..." : "Submit Enquiry"}
                          </span>
                          {isSubmitting && <div className={styles.spinner} />}
                          {!isSubmitting && (
                            <svg
                              className={styles.btnArrow}
                              viewBox="0 0 24 24"
                              fill="currentColor"
                            >
                              <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
                            </svg>
                          )}
                        </button>
                      </form>
                    )}
                  </div>
                </OrnamentalFrame>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
