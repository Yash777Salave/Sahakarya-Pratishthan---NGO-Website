import React from "react";
import { Link } from "react-router-dom";
import {
  FaGraduationCap,
  FaHandHoldingMedical,
  FaTree,
  FaPaw,
  FaUtensils,
  FaPalette,
  FaHeart,
  FaUsers,
  FaArrowRight,
  FaPlayCircle,
} from "react-icons/fa";
import Navbar from "../Navbar";
import "./DepartmentPage.css";

/**
 * Navigation tabs connecting every department page across the site
 */
const DEPARTMENTS = [
  { label: "Education", path: "/education", icon: <FaGraduationCap aria-hidden="true" /> },
  { label: "Health Camps", path: "/health", icon: <FaHandHoldingMedical aria-hidden="true" /> },
  { label: "Tree Plantation", path: "/treeplantation", icon: <FaTree aria-hidden="true" /> },
  { label: "Water for Wildlife", path: "/waterwildlife", icon: <FaPaw aria-hidden="true" /> },
  { label: "Food Donation", path: "/foodDonation", icon: <FaUtensils aria-hidden="true" /> },
  { label: "Extra Activities", path: "/extraActivity", icon: <FaPalette aria-hidden="true" /> },
];

/**
 * Reusable Department Page Shell matching the About / Home / Work design system.
 * Renders Navbar, themed animated Hero, sibling switcher tabs, optional responsive
 * video showcase, wrapped *History content, and a compact action band.
 * Note: Footer is already rendered inside each *History component.
 */
const DepartmentShell = ({
  theme = "blue",
  badge,
  icon,
  title,
  subtitle,
  bannerImage,
  activeRoute,
  videoSrc,
  videoBadge = "Field Highlight",
  videoTitle,
  videoDescription,
  children,
}) => {
  return (
    <>
      <Navbar />
      <main className={`sh-dept-page sh-dept-page--${theme}`}>
        {/* Hero Banner */}
        <section
          className="sh-dept-hero"
          style={bannerImage ? { backgroundImage: `url('${bannerImage}')` } : undefined}
          aria-labelledby="dept-hero-title"
        >
          <div className="sh-dept-hero-overlay" aria-hidden="true" />
          <div className="sh-dept-hero-glow" aria-hidden="true" />

          <div className="sh-dept-hero-content">
            <div className="sh-dept-hero-icon-ring" aria-hidden="true">
              {icon}
            </div>
            <span className="sh-dept-hero-badge">{badge}</span>
            <h1 id="dept-hero-title" className="sh-dept-hero-title">
              {title}
            </h1>
            <p className="sh-dept-hero-subtitle">{subtitle}</p>
            <div className="sh-dept-hero-actions">
              <Link
                to="/donate-us"
                className="sh-dept-btn-primary"
                aria-label={`Donate to support ${title}`}
              >
                <FaHeart aria-hidden="true" />
                <span>Support This Cause</span>
              </Link>
              <Link
                to="/contact"
                className="sh-dept-btn-secondary"
                aria-label={`Volunteer for ${title}`}
              >
                <FaUsers aria-hidden="true" />
                <span>Join as Volunteer</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Cross-Department Switcher Bar */}
        <nav className="sh-dept-switcher" aria-label="Explore all initiatives">
          <div className="sh-dept-container">
            <ul className="sh-dept-switcher-list">
              {DEPARTMENTS.map((dept) => {
                const isActive = dept.path === activeRoute;
                return (
                  <li key={dept.path}>
                    <Link
                      to={dept.path}
                      className={`sh-dept-switcher-link ${isActive ? "is-active" : ""}`}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {dept.icon}
                      <span>{dept.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>

        {/* Optional Responsive Video Highlight Card */}
        {videoSrc && (
          <section className="sh-dept-media-band" aria-label={`${title} video highlight`}>
            <div className="sh-dept-container">
              <div className="sh-dept-media-card">
                <div className="sh-dept-media-frame">
                  <video
                    src={videoSrc}
                    controls
                    loop
                    muted
                    autoPlay
                    playsInline
                    className="sh-dept-video"
                  >
                    Your browser does not support the video tag.
                  </video>
                </div>
                <div className="sh-dept-media-info">
                  <span className="sh-dept-media-pill">
                    <FaPlayCircle aria-hidden="true" />
                    <span>{videoBadge}</span>
                  </span>
                  <h2 className="sh-dept-media-title">{videoTitle}</h2>
                  <p className="sh-dept-media-desc">{videoDescription}</p>
                  <Link to="/donate-us" className="sh-dept-btn-primary">
                    <span>Help Us Do More</span>
                    <FaArrowRight aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Wrapped Department History Content (All Data Preserved 100%) */}
        <div className="sh-dept-content-wrap">{children}</div>
      </main>
    </>
  );
};

export default DepartmentShell;
