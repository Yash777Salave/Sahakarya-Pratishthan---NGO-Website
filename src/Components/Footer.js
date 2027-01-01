import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaWhatsapp,
  FaLinkedinIn,
  FaYoutube,
  FaInstagram,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaHeart,
  FaArrowRight,
  FaCheckCircle,
  FaPaperPlane,
} from "react-icons/fa";

// Visual Assets
import Logo from "../Assets/SahakaryaLOGO-removebg-preview.png";

import "./Footer.css";

/**
 * Navigation & Initiative Link Configurations
 */
const QUICK_LINKS = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Our Team", path: "/team" },
  { label: "Contact Us", path: "/contact" },
  { label: "Donate to Support", path: "/donate-us" },
];

const INITIATIVE_LINKS = [
  { label: "Child Education", path: "/education" },
  { label: "Medical & Health Camps", path: "/health" },
  { label: "Tree Plantation Drive", path: "/treeplantation" },
  { label: "Water for Wildlife", path: "/waterwildlife" },
  { label: "Food Donation & Relief", path: "/foodDonation" },
  { label: "Extra Activities", path: "/extraActivity" },
];

const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/company/sahakarya-foundation/",
    icon: <FaLinkedinIn aria-hidden="true" />,
    className: "social-linkedin",
    ariaLabel: "Follow Sahakarya Pratishthan on LinkedIn",
  },
  {
    name: "YouTube",
    url: "https://www.youtube.com/@%E0%A4%B8%E0%A4%B9%E0%A4%95%E0%A4%BE%E0%A4%B0%E0%A5%8D%E0%A4%AF%E0%A4%AA%E0%A5%8D%E0%A4%B0%E0%A4%A4%E0%A4%BF%E0%A4%B7%E0%A5%8D%E0%A4%A0%E0%A4%BE%E0%A4%A8",
    icon: <FaYoutube aria-hidden="true" />,
    className: "social-youtube",
    ariaLabel: "Subscribe to Sahakarya Pratishthan on YouTube",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/sahakarya__pratishthan?xtok=MXF0dHBicXMzdG4wag==",
    icon: <FaInstagram aria-hidden="true" />,
    className: "social-instagram",
    ariaLabel: "Follow Sahakarya Pratishthan on Instagram",
  },
  // {
  //   name: "WhatsApp Direct",
  //   url: "https://wa.me/919404476136?text=Hello%20Sahakarya%20Pratishthan%2C%20I%20would%20like%20to%20learn%20more%20about%20your%20initiatives",
  //   icon: <FaWhatsapp aria-hidden="true" />,
  //   className: "social-whatsapp",
  //   ariaLabel: "Chat with Sahakarya Pratishthan on WhatsApp",
  // },
  // {
  //   name: "Facebook",
  //   url: "https://www.facebook.com/sahakaryapratishthan",
  //   icon: <FaFacebookF aria-hidden="true" />,
  //   className: "social-facebook",
  //   ariaLabel: "Follow Sahakarya Pratishthan on Facebook",
  // },
];

/**
 * Modern, accessible, fully responsive Footer Component
 */
const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Newsletter subscription state
  const [emailInput, setEmailInput] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState("idle"); // 'idle' | 'success' | 'error'
  const [feedbackMessage, setFeedbackMessage] = useState("");

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailInput.trim() || !emailRegex.test(emailInput.trim())) {
      setNewsletterStatus("error");
      setFeedbackMessage("Please enter a valid email address.");
      return;
    }

    setNewsletterStatus("success");
    setFeedbackMessage("Thank you! You're subscribed to our monthly updates.");
    setEmailInput("");

    setTimeout(() => {
      setNewsletterStatus("idle");
      setFeedbackMessage("");
    }, 6000);
  };

  return (
    <footer className="sh-footer" role="contentinfo">
      <div className="sh-footer-container">
        {/* Main 4-Column Layout Grid */}
        <div className="sh-footer-grid">
          {/* Column 1: Organization Brand & Social */}
          <div className="sh-footer-col">
            <Link
              to="/"
              className="sh-footer-brand-link"
              aria-label="Sahakarya Pratishthan Homepage"
            >
              <img
                src={Logo}
                alt="Sahakarya Pratishthan Logo"
                className="sh-footer-logo"
              />
              <div>
                <div className="sh-footer-brand-title">Sahakarya Pratishthan</div>
                <div className="sh-footer-brand-subtitle">Together We Serve, Together We Transform</div>
              </div>
            </Link>

            <p className="sh-footer-about">
              A grassroots youth movement dedicated to child education, rural
              health camps, environmental afforestation, and water conservation
              across Maharashtra.
            </p>
            {/* # Add Registration Number */}
            {/* <div className="sh-footer-reg-badge">
              <FaCheckCircle className="sh-reg-icon" aria-hidden="true" />
              <span>Reg. Non-Profit • MH/1234/Dhule</span>
            </div> */}

            {/* Social Media Links */}
            <ul
              className="sh-footer-socials"
              aria-label="Social media profiles"
            >
              {SOCIAL_LINKS.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`sh-social-link ${social.className}`}
                    aria-label={social.ariaLabel}
                  >
                    {social.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="sh-footer-col">
            <h3 className="sh-footer-heading">Quick Links</h3>
            <nav aria-label="Footer Quick Links" className="sh-footer-nav-wrapper">
              <ul className="sh-footer-links-list">
                {QUICK_LINKS.map((link) => (
                  <li key={link.label} className="sh-footer-link-item">
                    <Link to={link.path} className="sh-footer-nav-link">
                      <FaArrowRight
                        className="sh-nav-bullet"
                        aria-hidden="true"
                      />
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Column 3: Key Initiatives */}
          <div className="sh-footer-col">
            <h3 className="sh-footer-heading">Our Initiatives</h3>
            <nav aria-label="Footer Causes Navigation" className="sh-footer-nav-wrapper">
              <ul className="sh-footer-links-list">
                {INITIATIVE_LINKS.map((link) => (
                  <li key={link.label} className="sh-footer-link-item">
                    <Link to={link.path} className="sh-footer-nav-link">
                      <FaArrowRight
                        className="sh-nav-bullet"
                        aria-hidden="true"
                      />
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Column 4: WhatsApp Group, Newsletter & Direct Contact */}
          <div className="sh-footer-col">
            <h3 className="sh-footer-heading">Join Our Community</h3>

            {/* WhatsApp Group Join Card */}
            <div className="sh-whatsapp-card">
              <div className="sh-whatsapp-header">
                <FaWhatsapp className="sh-whatsapp-badge-icon" aria-hidden="true" />
                <div>
                  <div className="sh-whatsapp-title">Volunteer WhatsApp Group</div>
                  <p className="sh-whatsapp-desc">
                    Get real-time updates on upcoming health camps and tree plantation drives.
                  </p>
                </div>
              </div>
              <a
                href="https://wa.me/919404476136?text=Hi%2C%20I%20would%20like%20to%20join%20the%20Sahakarya%20Pratishthan%20volunteer%20group"
                target="_blank"
                rel="noopener noreferrer"
                className="sh-whatsapp-join-btn"
                aria-label="Join Sahakarya Pratishthan WhatsApp volunteer group"
              >
                <FaWhatsapp aria-hidden="true" />
                <span>Join WhatsApp Group</span>
              </a>
            </div>

            {/* Newsletter Subscription */}
            <div className="sh-newsletter-form-box">
              <p className="sh-newsletter-text">
                Subscribe for monthly grassroots stories & financial transparency reports.
              </p>
              <form
                className="sh-newsletter-form"
                onSubmit={handleNewsletterSubmit}
                noValidate
              >
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="Enter your email"
                  className="sh-newsletter-input"
                  aria-label="Email address for monthly updates"
                />
                <button
                  type="submit"
                  className="sh-newsletter-submit-btn"
                  aria-label="Submit newsletter subscription"
                >
                  <FaPaperPlane aria-hidden="true" />
                </button>
              </form>
              {newsletterStatus !== "idle" && (
                <div
                  className={`sh-newsletter-feedback ${
                    newsletterStatus === "success"
                      ? "sh-feedback-success"
                      : "sh-feedback-error"
                  }`}
                  role="alert"
                >
                  {newsletterStatus === "success" ? (
                    <FaCheckCircle aria-hidden="true" />
                  ) : null}
                  <span>{feedbackMessage}</span>
                </div>
              )}
            </div>

            {/* Contact Details */}
            <ul className="sh-footer-contact-list">
              <li className="sh-contact-item">
                <FaMapMarkerAlt className="sh-contact-icon" aria-hidden="true" />
                <span>Plot 46, Krushi Colony, Aadarsh Nagar, Deopur, Dhule, MH 424005</span>
              </li>
              <li className="sh-contact-item">
                <FaPhoneAlt className="sh-contact-icon" aria-hidden="true" />
                <a href="tel:09404476136" className="sh-contact-link">
                  +91 94044 76136
                </a>
              </li>
              <li className="sh-contact-item">
                <FaEnvelope className="sh-contact-icon" aria-hidden="true" />
                <a href="mailto:sahakaryapratishthan.joinus@gmail.com" className="sh-contact-link">
                  sahakaryapratishthan.joinus@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Horizontal Divider */}
        <hr className="sh-footer-divider" />

        {/* Bottom Bar: Copyright & Legal */}
        <div className="sh-footer-bottom">
          <p className="sh-footer-copyright">
            © {currentYear} Sahakarya Pratishthan. All rights reserved.
          </p>

          <div className="sh-footer-legal-links">
            <Link to="/about" className="sh-legal-link">
              Privacy Policy
            </Link>
            <Link to="/about" className="sh-legal-link">
              Terms & Conditions
            </Link>
            <Link to="/contact" className="sh-legal-link">
              Sitemap
            </Link>
          </div>

          <div className="sh-heart-tag">
            <span>Handcrafted with</span>
            <FaHeart className="sh-heart-icon" aria-hidden="true" />
            <span>by Youth Volunteers</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
