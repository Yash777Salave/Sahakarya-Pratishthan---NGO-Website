import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaHeart,
  FaUsers,
  FaEye,
  FaBullseye,
  FaGraduationCap,
  FaHandHoldingMedical,
  FaTree,
  FaPaw,
  FaHandsHelping,
  FaUtensils,
  FaLeaf,
  FaChartLine,
  FaMapMarkedAlt,
  FaSeedling,
  FaFire,
  FaBookOpen,
  FaArrowRight,
  FaChevronDown,
  FaPalette,
} from "react-icons/fa";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "./About.css";

const HERO_IMAGE_URL =
  "https://media.istockphoto.com/id/537311780/photo/unity-of-indian-children-asia.jpg?s=612x612&w=0&k=20&c=MaI8mTFkStJHG4ZyKXNbynkdSCObejk73qutdW7vS7k=";

/**
 * In-page quick navigation tabs for effortless orientation
 */
const SECTION_TABS = [
  { id: "about-overview", label: "Overview" },
  { id: "who-we-are", label: "Who We Are" },
  { id: "our-vision", label: "Our Vision" },
  { id: "our-mission", label: "Our Mission" },
  { id: "our-story", label: "Our Story" },
];

/**
 * "What We Do at a Glance" quick-understanding strip linking to every department page
 */
const FOCUS_AREAS = [
  {
    id: "focus-edu",
    label: "Child Education",
    hint: "Books & special schools",
    route: "/education",
    icon: <FaGraduationCap aria-hidden="true" />,
    theme: "sh-about-icon--blue",
  },
  {
    id: "focus-health",
    label: "Health Camps",
    hint: "Full body, dental & eye",
    route: "/health",
    icon: <FaHandHoldingMedical aria-hidden="true" />,
    theme: "sh-about-icon--rose",
  },
  {
    id: "focus-food",
    label: "Food Relief",
    hint: "Meals & essentials",
    route: "/foodDonation",
    icon: <FaUtensils aria-hidden="true" />,
    theme: "sh-about-icon--amber",
  },
  {
    id: "focus-trees",
    label: "Tree Plantation",
    hint: "Green & eco drives",
    route: "/treeplantation",
    icon: <FaTree aria-hidden="true" />,
    theme: "sh-about-icon--emerald",
  },
  {
    id: "focus-animals",
    label: "Animal Care",
    hint: "Water-pot programs",
    route: "/waterwildlife",
    icon: <FaPaw aria-hidden="true" />,
    theme: "sh-about-icon--orange",
  },
  {
    id: "focus-community",
    label: "Elderly & Art",
    hint: "Care homes & kids art",
    route: "/extraActivity",
    icon: <FaPalette aria-hidden="true" />,
    theme: "sh-about-icon--purple",
  },
];

/**
 * Structured overview highlights (original paragraphs kept verbatim)
 */
const OVERVIEW_BLOCKS = [
  {
    id: "overview-1",
    eyebrow: "Education & Health",
    icon: <FaGraduationCap aria-hidden="true" />,
    theme: "sh-about-icon--blue",
    text: "Sahakarya Pratishthan is a group of passionate young people who believe in creating positive change in our communities. Over the years, we have worked hard to help children in need, including those in special schools. We provide important learning materials and tools to make their education easier. We also organize health camps in schools and villages, where we offer full body checkups, dental care, and eye care.",
  },
  {
    id: "overview-2",
    eyebrow: "Food, Nature, Elderly & Art",
    icon: <FaLeaf aria-hidden="true" />,
    theme: "sh-about-icon--emerald",
    text: "We also help needy families by organizing food donation camps to ensure they have the daily necessities. We care about the environment and run tree plantation events and animal care programs to teach people about living sustainably and protecting nature. We also support the elderly in old age homes by providing them with essential supplies and spending time with them to bring joy into their lives. We organize art events for children, giving them the tools and guidance to express themselves.",
  },
  {
    id: "overview-3",
    eyebrow: "Our Commitment",
    icon: <FaHeart aria-hidden="true" />,
    theme: "sh-about-icon--orange",
    text: "At Sahakarya Pratishthan, we are committed to making a real difference in many areas of life, bringing people together to create a better and more caring society.",
  },
];

/**
 * Existing "Who Are We?" points with scannable headings & themed icons
 */
const WHO_WE_ARE_ITEMS = [
  {
    id: "who-youth",
    title: "Grassroots Youth Movement",
    icon: <FaUsers aria-hidden="true" />,
    theme: "sh-about-icon--orange",
    text: "Sahakarya Pratishthan is a youth-driven organization founded by like-minded individuals who believe in the power of collective action at the grassroots level.",
    featured: true,
  },
  {
    id: "who-education",
    title: "Inclusive Child Education",
    icon: <FaGraduationCap aria-hidden="true" />,
    theme: "sh-about-icon--blue",
    text: "We have successfully implemented programs for children in blind, handicapped, and special kids’ schools by providing them with essential learning materials and educational support.",
  },
  {
    id: "who-elderly",
    title: "Old-Age Home Support",
    icon: <FaHandsHelping aria-hidden="true" />,
    theme: "sh-about-icon--rose",
    text: "We also organize events in old-age homes to ensure they receive daily necessities, thus making their life more comfortable and fulfilling.",
  },
  {
    id: "who-food",
    title: "Food Donation Camps",
    icon: <FaUtensils aria-hidden="true" />,
    theme: "sh-about-icon--amber",
    text: "We regularly organize food donation camps to support marginalized families with their daily needs.",
  },
  {
    id: "who-environment",
    title: "Environment & Animal Care",
    icon: <FaLeaf aria-hidden="true" />,
    theme: "sh-about-icon--emerald",
    text: "We run environmental programs focused on tree plantation and animal care.",
  },
];

/**
 * Existing "Our Vision" pillars with scannable headings, icons & routes
 */
const VISION_ITEMS = [
  {
    id: "vision-education",
    title: "Education",
    icon: <FaGraduationCap aria-hidden="true" />,
    theme: "sh-about-icon--blue",
    route: "/education",
    ariaLabel: "Explore Child Education initiative",
    text: "Spreading awareness about education while offering necessary opportunities.",
  },
  {
    id: "vision-health",
    title: "Healthcare",
    icon: <FaHandHoldingMedical aria-hidden="true" />,
    theme: "sh-about-icon--rose",
    route: "/health",
    ariaLabel: "Explore Medical & Health Camps initiative",
    text: "Providing healthcare facilities for the needy through regular health camps and arranging free medical treatments.",
  },
  {
    id: "vision-environment",
    title: "Environment",
    icon: <FaTree aria-hidden="true" />,
    theme: "sh-about-icon--emerald",
    route: "/treeplantation",
    ariaLabel: "Explore Tree Plantation Drive initiative",
    text: "Restoring the environment through tree plantation drives and efforts promoting eco-friendly practices.",
  },
  {
    id: "vision-wildlife",
    title: "Animal Welfare",
    icon: <FaPaw aria-hidden="true" />,
    theme: "sh-about-icon--amber",
    route: "/waterwildlife",
    ariaLabel: "Explore Water for Wildlife initiative",
    text: "Animal welfare through initiatives such as water-pot programs.",
  },
];

/**
 * Existing "Our Story" paragraphs with chapter titles & icon markers
 */
const STORY_PARAGRAPHS = [
  {
    id: "story-1",
    chapter: "Chapter 01",
    title: "The Moment That Changed Everything",
    icon: <FaSeedling aria-hidden="true" />,
    theme: "sh-about-icon--rose",
    text: "The idea for Sahakarya Pratishthan was born from a heartbreaking event. A group of us, young students, witnessed a tragic road accident where a mother lost her life, leaving behind a little girl. This little girl, now orphaned, stood at the crossroads of life where her future seemed uncertain. Seeing this broke our hearts, and we felt a deep responsibility.",
  },
  {
    id: "story-2",
    chapter: "Chapter 02",
    title: "One Child, A Bigger Purpose",
    icon: <FaFire aria-hidden="true" />,
    theme: "sh-about-icon--orange",
    text: "We decided to take on the girl's education, a small gesture, but it marked the start of something much bigger. What started with helping one child inspired us to help many, and the fire of social responsibility that was ignited that day has been burning brightly ever since.",
  },
  {
    id: "story-3",
    chapter: "Chapter 03",
    title: "Growing Into a Youth Movement",
    icon: <FaHandsHelping aria-hidden="true" />,
    theme: "sh-about-icon--emerald",
    text: "It soon became a movement of young people committed to making a difference in the lives of others. We realize that we can help make the world a better place if we work together and care for those who need it the most. Over time, our NGO has grown and taken on many challenges successfully along the way. As we worked, we started noticing other problems in society- whether it was the environment, animal care, or the needs of people with various disabilities. The members of Sahakarya Pratishthan have come together to find solutions to these issues and helped resolve those with the utmost planning. Today, Sahakarya Pratishthan works in different areas, tackling a range of social issues to make life better for everyone.",
  },
];

const AboutUs = () => {
  const pageRef = useRef(null);
  const [activeTab, setActiveTab] = useState("about-overview");

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const revealItems = root.querySelectorAll(".sh-about-reveal");

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (
      prefersReducedMotion ||
      typeof IntersectionObserver === "undefined"
    ) {
      revealItems.forEach((el) => el.classList.add("is-visible"));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.1,
          rootMargin: "0px 0px -40px 0px",
        }
      );

      revealItems.forEach((el) => revealObserver.observe(el));

      // Section spy for active quick-nav pill
      const sectionIds = SECTION_TABS.map((t) => t.id);
      const spyObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveTab(entry.target.id);
            }
          });
        },
        {
          rootMargin: "-35% 0px -55% 0px",
          threshold: 0,
        }
      );

      sectionIds.forEach((id) => {
        const el = document.getElementById(id);
        if (el) spyObserver.observe(el);
      });

      return () => {
        revealObserver.disconnect();
        spyObserver.disconnect();
      };
    }

    return undefined;
  }, []);

  const scrollToSection = (sectionId) => {
    const target = document.getElementById(sectionId);
    if (target) {
      setActiveTab(sectionId);
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <Navbar />
      <main className="sh-about-page" ref={pageRef}>
        {/* ================================================================
            Hero Banner
            ================================================================ */}
        <section
          className="sh-about-hero"
          style={{ backgroundImage: `url('${HERO_IMAGE_URL}')` }}
          aria-labelledby="about-hero-heading"
        >
          <div className="sh-about-hero-overlay" aria-hidden="true" />
          <div className="sh-about-hero-glow" aria-hidden="true" />

          <div className="sh-about-hero-content">
            <span className="sh-about-hero-badge">
              <FaHandsHelping
                className="sh-about-hero-badge-icon"
                aria-hidden="true"
              />
              <span>Sahakarya Pratishthan</span>
            </span>
            <h1 id="about-hero-heading" className="sh-about-hero-title">
              About Us
            </h1>
            <p className="sh-about-hero-subtitle">
              Passionate young people creating positive change across education,
              healthcare, food relief, nature, and elder care.
            </p>
            <span className="sh-about-hero-accent" aria-hidden="true" />
          </div>

          <button
            type="button"
            className="sh-about-scroll-cue"
            onClick={() => scrollToSection("about-overview")}
            aria-label="Scroll to About Us overview"
          >
            <FaChevronDown aria-hidden="true" />
          </button>
        </section>

        {/* ================================================================
            Quick Section Jump Bar (Easy Orientation)
            ================================================================ */}
        <nav
          className="sh-about-quicknav"
          aria-label="About page sections"
        >
          <div className="sh-about-container">
            <ul className="sh-about-quicknav-list">
              {SECTION_TABS.map((tab) => (
                <li key={tab.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(tab.id)}
                    className={`sh-about-quicknav-btn ${
                      activeTab === tab.id ? "is-active" : ""
                    }`}
                    aria-current={activeTab === tab.id ? "true" : undefined}
                  >
                    {tab.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* ================================================================
            1. About Us Overview + "What We Do at a Glance"
            ================================================================ */}
        <section
          id="about-overview"
          className="sh-about-band sh-about-band--white"
          aria-labelledby="about-overview-heading"
        >
          <div className="sh-about-container">
            <div className="sh-about-section-header sh-about-reveal">
              <span className="sh-about-badge">
                <FaBookOpen className="sh-about-badge-icon" aria-hidden="true" />
                <span>What We Do</span>
              </span>
              <h2 id="about-overview-heading" className="sh-about-section-title">
                At a <span className="sh-about-title-highlight">Glance</span>
              </h2>
              <p className="sh-about-section-desc">
                Tap any area below to explore our active programs directly.
              </p>
            </div>

            {/* 6-Card Instant Overview Strip */}
            <ul className="sh-about-focus-grid">
              {FOCUS_AREAS.map((area, idx) => (
                <li
                  key={area.id}
                  className="sh-about-reveal"
                  style={{ transitionDelay: `${Math.min(idx * 55, 275)}ms` }}
                >
                  <Link
                    to={area.route}
                    className="sh-about-focus-card"
                    aria-label={`${area.label}: ${area.hint}`}
                  >
                    <div
                      className={`sh-about-icon-badge sh-about-icon-badge--sm ${area.theme}`}
                      aria-hidden="true"
                    >
                      {area.icon}
                    </div>
                    <div className="sh-about-focus-meta">
                      <span className="sh-about-focus-label">{area.label}</span>
                      <span className="sh-about-focus-hint">{area.hint}</span>
                    </div>
                    <FaArrowRight
                      className="sh-about-focus-arrow"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>

            {/* Full About Us Overview Card (Broken into Scannable Blocks) */}
            <article className="sh-about-intro-card sh-about-reveal">
              <FaHeart className="sh-about-watermark" aria-hidden="true" />

              <div className="sh-about-card-head">
                <div
                  className="sh-about-icon-badge sh-about-icon--orange sh-about-icon-float"
                  aria-hidden="true"
                >
                  <FaHeart />
                </div>
                <div>
                  <span className="sh-about-badge">
                    <span>About Us</span>
                  </span>
                  <p className="sh-about-card-sub">
                    How we bring communities together
                  </p>
                </div>
              </div>

              <div className="sh-about-overview-list">
                {OVERVIEW_BLOCKS.map((block) => (
                  <div key={block.id} className="sh-about-overview-row">
                    <div className="sh-about-overview-eyebrow">
                      <span
                        className={`sh-about-mini-icon ${block.theme}`}
                        aria-hidden="true"
                      >
                        {block.icon}
                      </span>
                      <span>{block.eyebrow}</span>
                    </div>
                    <p className="sh-about-overview-text">{block.text}</p>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </section>

        {/* ================================================================
            2. Who Are We? Section
            ================================================================ */}
        <section
          id="who-we-are"
          className="sh-about-band sh-about-band--tinted"
          aria-labelledby="who-we-are-heading"
        >
          <div className="sh-about-container">
            <div className="sh-about-section-header sh-about-reveal">
              <span className="sh-about-badge">
                <FaUsers className="sh-about-badge-icon" aria-hidden="true" />
                <span>Our Identity</span>
              </span>
              <h2 id="who-we-are-heading" className="sh-about-section-title">
                Who Are{" "}
                <span className="sh-about-title-highlight">We?</span>
              </h2>
            </div>

            <ul className="sh-about-who-grid">
              {WHO_WE_ARE_ITEMS.map((item, idx) => (
                <li
                  key={item.id}
                  className={`sh-about-who-card sh-about-reveal ${
                    item.featured ? "sh-about-who-card--featured" : ""
                  }`}
                  style={{ transitionDelay: `${Math.min(idx * 65, 260)}ms` }}
                >
                  <div
                    className={`sh-about-icon-badge ${item.theme}`}
                    aria-hidden="true"
                  >
                    {item.icon}
                  </div>
                  <div className="sh-about-card-content">
                    <h3 className="sh-about-card-heading">{item.title}</h3>
                    <p className="sh-about-card-text">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ================================================================
            3. Our Vision Section
            ================================================================ */}
        <section
          id="our-vision"
          className="sh-about-band sh-about-band--white"
          aria-labelledby="our-vision-heading"
        >
          <div className="sh-about-container">
            <div className="sh-about-section-header sh-about-reveal">
              <span className="sh-about-badge">
                <FaEye className="sh-about-badge-icon" aria-hidden="true" />
                <span>Future Focus</span>
              </span>
              <h2 id="our-vision-heading" className="sh-about-section-title">
                Our <span className="sh-about-title-highlight">Vision</span>
              </h2>
              <p className="sh-about-section-desc">
                We envision a future where every community in India has equal
                access to the essential resources for living a fulfilling life.
                This mainly involves:
              </p>
            </div>

            <ul className="sh-about-vision-grid">
              {VISION_ITEMS.map((item, idx) => (
                <li
                  key={item.id}
                  className="sh-about-vision-item sh-about-reveal"
                  style={{ transitionDelay: `${idx * 75}ms` }}
                >
                  <Link
                    to={item.route}
                    className="sh-about-vision-card"
                    aria-label={item.ariaLabel}
                  >
                    <div
                      className={`sh-about-icon-badge ${item.theme}`}
                      aria-hidden="true"
                    >
                      {item.icon}
                    </div>
                    <h3 className="sh-about-card-heading">{item.title}</h3>
                    <p className="sh-about-card-text">{item.text}</p>
                    <span className="sh-about-card-action">
                      <span>Explore Program</span>
                      <FaArrowRight
                        className="sh-about-card-arrow"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="sh-about-vision-note sh-about-reveal">
              <div
                className="sh-about-note-icon sh-about-icon--orange"
                aria-hidden="true"
              >
                <FaLeaf />
              </div>
              <p>
                We believe our genuine initiative will help deepen a
                long-lasting connection between various communities and the
                environment. It will raise the sense of shared responsibility in
                society and the care for nature.
              </p>
            </div>
          </div>
        </section>

        {/* ================================================================
            4. Our Mission Section
            ================================================================ */}
        <section
          id="our-mission"
          className="sh-about-band sh-about-band--tinted"
          aria-labelledby="our-mission-heading"
        >
          <div className="sh-about-container">
            <div className="sh-about-section-header sh-about-reveal">
              <span className="sh-about-badge">
                <FaBullseye
                  className="sh-about-badge-icon"
                  aria-hidden="true"
                />
                <span>Our Purpose</span>
              </span>
              <h2 id="our-mission-heading" className="sh-about-section-title">
                Our <span className="sh-about-title-highlight">Mission</span>
              </h2>
            </div>

            <div className="sh-about-mission-layout">
              <div className="sh-about-mission-card sh-about-mission-card--lead sh-about-reveal">
                <div
                  className="sh-about-icon-badge sh-about-icon--orange sh-about-icon-float"
                  aria-hidden="true"
                >
                  <FaBullseye />
                </div>
                <div className="sh-about-card-content">
                  <span className="sh-about-inline-eyebrow">Core Mission</span>
                  <p className="sh-about-mission-lead-text">
                    At Sahakarya Pratishthan, our mission is to empower
                    underprivileged communities across India through impactful
                    programs in education, healthcare, animal care, and
                    environmental sustainability.
                  </p>
                </div>
              </div>

              <div
                className="sh-about-mission-card sh-about-reveal"
                style={{ transitionDelay: "80ms" }}
              >
                <div className="sh-about-mission-head">
                  <div
                    className="sh-about-icon-badge sh-about-icon--blue"
                    aria-hidden="true"
                  >
                    <FaChartLine />
                  </div>
                  <h3 className="sh-about-card-heading">6 Years of Growth</h3>
                </div>
                <p className="sh-about-card-text">
                  Over the last six years, our organization has seen remarkable
                  growth in terms of the number of active members and being able
                  to provide help in places that many people didn’t know about
                  before.
                </p>
              </div>

              <div
                className="sh-about-mission-card sh-about-reveal"
                style={{ transitionDelay: "160ms" }}
              >
                <div className="sh-about-mission-head">
                  <div
                    className="sh-about-icon-badge sh-about-icon--emerald"
                    aria-hidden="true"
                  >
                    <FaMapMarkedAlt />
                  </div>
                  <h3 className="sh-about-card-heading">Expansion Roadmap</h3>
                </div>

                {/* Visual 2-Phase Snapshot for Fast Scanning */}
                <div className="sh-about-phase-pills">
                  <div className="sh-about-phase-pill">
                    <span className="sh-about-phase-num">Phase 1</span>
                    <span>Dhule villages & Maharashtra</span>
                  </div>
                  <FaArrowRight
                    className="sh-about-phase-arrow"
                    aria-hidden="true"
                  />
                  <div className="sh-about-phase-pill sh-about-phase-pill--next">
                    <span className="sh-about-phase-num">Phase 2</span>
                    <span>Partner NGOs across India</span>
                  </div>
                </div>

                <p className="sh-about-card-text">
                  In the first phase, we plan to open new branches in nearby
                  villages around Dhule city in the state of Maharashtra. Our
                  goal is to expand further into different districts across
                  Maharashtra by collaborating with other established non-profit
                  organizations. In the second phase, we aim to connect with
                  NGOs from other states in India, allowing us to reach the
                  grassroots level and extend our impact nationwide.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            5. Our Story Section
            ================================================================ */}
        <section
          id="our-story"
          className="sh-about-band sh-about-band--warm"
          aria-labelledby="our-story-heading"
        >
          <div className="sh-about-container">
            <div className="sh-about-section-header sh-about-reveal">
              <span className="sh-about-badge">
                <FaHeart className="sh-about-badge-icon" aria-hidden="true" />
                <span>How It Began</span>
              </span>
              <h2 id="our-story-heading" className="sh-about-section-title">
                Our <span className="sh-about-title-highlight">Story</span>
              </h2>
              <p className="sh-about-section-desc">
                From one act of compassion to a youth-led movement across communities.
              </p>
            </div>

            <div className="sh-about-story-card sh-about-reveal">
              <FaHeart className="sh-about-watermark" aria-hidden="true" />

              <ol className="sh-about-story-timeline">
                {STORY_PARAGRAPHS.map((chapter, idx) => (
                  <li
                    key={chapter.id}
                    className="sh-about-story-step sh-about-reveal"
                    style={{ transitionDelay: `${idx * 90}ms` }}
                  >
                    <div
                      className={`sh-about-story-node ${chapter.theme}`}
                      aria-hidden="true"
                    >
                      {chapter.icon}
                    </div>
                    <div className="sh-about-story-body">
                      <span className="sh-about-story-chapter">
                        {chapter.chapter}
                      </span>
                      <h3 className="sh-about-story-heading">
                        {chapter.title}
                      </h3>
                      <p className="sh-about-story-text">{chapter.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ================================================================
            Connected Action Band (Matches Work.js CTA Styling)
            ================================================================ */}
        <section
          className="sh-about-cta-section"
          aria-labelledby="about-cta-heading"
        >
          <div className="sh-about-container">
            <div className="sh-about-cta-box sh-about-reveal">
              <h2 id="about-cta-heading" className="sh-about-cta-title">
                Join Us in Creating Lasting Change
              </h2>
              <p className="sh-about-cta-subtitle">
                Support a cause, volunteer on the ground, or meet the youth team
                driving every initiative.
              </p>
              <div className="sh-about-cta-buttons">
                <Link
                  to="/donate-us"
                  className="sh-about-btn-primary"
                  aria-label="Donate to support Sahakarya Pratishthan"
                >
                  <FaHeart aria-hidden="true" />
                  <span>Support a Cause / Donate</span>
                </Link>
                <Link
                  to="/contact"
                  className="sh-about-btn-secondary"
                  aria-label="Contact Sahakarya Pratishthan to become a volunteer"
                >
                  <FaUsers aria-hidden="true" />
                  <span>Become a Volunteer</span>
                </Link>
                <Link
                  to="/team"
                  className="sh-about-btn-secondary"
                  aria-label="Meet the Sahakarya Pratishthan team"
                >
                  <span>Meet Our Team</span>
                  <FaArrowRight aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default AboutUs;
