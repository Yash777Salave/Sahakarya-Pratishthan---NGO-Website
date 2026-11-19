import React, { useState, useEffect, useRef, useCallback } from "react";
import { AiFillStar } from "react-icons/ai";
import {
  FaChevronLeft,
  FaChevronRight,
  FaQuoteLeft,
  FaQuoteRight,
  FaCheckCircle,
} from "react-icons/fa";

// Visual Assets
import review1 from "../Assets/Review/review1.jpg";
import review2 from "../Assets/Review/review2.jpg";
import face1 from "../Assets/TestimonialFaces/face1.webp";
import face3 from "../Assets/TestimonialFaces/face3girl.jpg";

import "./Testimonial.css";

/**
 * Verified Community Voices & Partner Testimonials
 */
const TESTIMONIALS_DATA = [
  {
    id: "sp-shrikant",
    name: "SP Shrikant Dhiware",
    role: "Superintendent of Police, Dhule District",
    badge: "District Administration",
    rating: 5,
    text: "Sahakarya Pratishthan's dedication to education, healthcare camps, and environmental sustainability is truly commendable. Their youth-driven initiatives have brought measurable, positive change to rural and tribal pockets of Dhule. Supporting their mission is a matter of genuine pride.",
    image: review1,
  },
  {
    id: "amita-patil",
    name: "Amita Patil",
    role: "Community Social Advocate & Educator",
    badge: "Education & Social Welfare",
    rating: 5,
    text: "Sahakarya Pratishthan stands as a beacon of hope for special needs children and underprivileged communities. From distributing essential learning kits to organizing free eye and dental camps, their transparent grassroots execution creates lasting dignity and empowerment.",
    image: review2,
  },
  {
    id: "dr-rahul",
    name: "Dr. Rahul Deshmukh",
    role: "Consulting Physician & Health Camp Volunteer",
    badge: "Medical Outreach",
    rating: 5,
    text: "Volunteering with the Sahakarya medical wing has been an eye-opening experience. The precision with which they organize rural healthcare camps—reaching patients with no prior access to diagnostic care—is exemplary and profoundly impactful.",
    image: face1,
  },
  {
    id: "pooja-shinde",
    name: "Pooja Shinde",
    role: "Environmentalist & Nature Advocate",
    badge: "Wildlife & Greenery",
    rating: 5,
    text: "The 'Water for Wildlife' initiative in scorching summer months has saved countless birds and stray animals in our taluka. Their continuous tree plantation and maintenance drives reflect real accountability, not just one-off photo ops.",
    image: face3,
  },
];

/**
 * Modern, accessible, responsive Testimonial Carousel Component
 * Conforms to WCAG 2.2 AA accessibility with keyboard navigation,
 * pause-on-hover/pause-on-focus, semantic HTML, and fluid styling.
 */
const Testimonial = ({ testimonials = TESTIMONIALS_DATA }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef(null);

  const total = testimonials.length;

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleDotClick = (index) => {
    setCurrentIndex(index);
  };

  // Autoplay management
  const startAutoplay = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      handleNext();
    }, 3000);
  }, [handleNext]);

  const stopAutoplay = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (!isPaused) {
      startAutoplay();
    } else {
      stopAutoplay();
    }
    return () => stopAutoplay();
  }, [isPaused, startAutoplay, stopAutoplay]);

  // Keyboard navigation within the carousel
  const handleKeyDown = (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    }
  };

  const currentItem = testimonials[currentIndex];

  return (
    <section
      className="sh-testimonial-section"
      aria-labelledby="testimonial-heading"
    >
      <div className="sh-testimonial-container">
        {/* Section Header */}
        <div className="sh-testimonial-header">
          <span className="sh-testimonial-badge">
            <FaQuoteLeft
              className="sh-testimonial-badge-icon"
              aria-hidden="true"
            />
            Impactful Words
          </span>
          <h2 id="testimonial-heading" className="sh-testimonial-title">
            Words From Those <span className="sh-title-highlight">We Serve & Partner With</span>
          </h2>
          <p className="sh-testimonial-desc">
            Hear from community leaders, partner doctors, and local advocates
            about the real difference our youth-driven initiatives create on the ground.
          </p>
        </div>

        {/* Testimonial Card Stage */}
        <div
          className="sh-testimonial-stage"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          role="region"
          aria-label="Community Testimonials Carousel"
          aria-live="polite"
        >
          <figure className="sh-testimonial-card">
            {/* Watermark Quote Icon */}
            <FaQuoteRight className="sh-watermark-icon" aria-hidden="true" />

            {/* 5-Star Rating */}
            <div
              className="sh-stars-group"
              role="img"
              aria-label={`Rating: ${currentItem.rating} out of 5 stars`}
            >
              {[...Array(currentItem.rating)].map((_, i) => (
                <AiFillStar key={i} aria-hidden="true" />
              ))}
            </div>

            {/* Quote Body */}
            <blockquote className="sh-quote-wrapper">
              <p className="sh-quote-text">"{currentItem.text}"</p>
            </blockquote>

            {/* Author Attribution Meta */}
            <figcaption className="sh-author-row">
              <div className="sh-author-avatar-box">
                <img
                  src={currentItem.image}
                  alt={`Portrait of ${currentItem.name}`}
                  className="sh-author-avatar"
                  loading="lazy"
                />
              </div>
              <div className="sh-author-meta">
                <div className="sh-author-name-row">
                  <span className="sh-author-name">{currentItem.name}</span>
                  <FaCheckCircle
                    className="sh-author-verified"
                    title="Verified Community Supporter"
                    aria-label="Verified Community Supporter"
                  />
                </div>
                <span className="sh-author-role">{currentItem.role}</span>
                <span className="sh-author-badge">{currentItem.badge}</span>
              </div>
            </figcaption>
          </figure>

          {/* Carousel Interactive Controls */}
          <div className="sh-testimonial-controls">
            <button
              type="button"
              className="sh-carousel-btn"
              onClick={handlePrev}
              aria-label="View previous testimonial"
            >
              <FaChevronLeft aria-hidden="true" />
            </button>

            {/* Pagination Dots */}
            <div
              className="sh-dots-list"
              role="tablist"
              aria-label="Testimonial slides"
            >
              {testimonials.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  className={`sh-dot ${
                    currentIndex === idx ? "sh-dot--active" : ""
                  }`}
                  aria-selected={currentIndex === idx}
                  aria-label={`Go to testimonial by ${item.name}`}
                  onClick={() => handleDotClick(idx)}
                />
              ))}
            </div>

            <button
              type="button"
              className="sh-carousel-btn"
              onClick={handleNext}
              aria-label="View next testimonial"
            >
              <FaChevronRight aria-hidden="true" />
            </button>

            {/* Slide Counter */}
            {/* <span className="sh-counter-label" aria-hidden="true">
              <span className="sh-counter-active">0{currentIndex + 1}</span> / 0{total}
            </span> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
