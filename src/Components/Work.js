import React from "react";
import CountUp from "react-countup";
import { useNavigate, Link } from "react-router-dom";
import {
  FaGraduationCap,
  FaHandHoldingMedical,
  FaTree,
  FaPaw,
  FaArrowRight,
  FaSearch,
  FaUsers,
  FaHandsHelping,
  FaChartLine,
  FaHeart,
  FaCheckCircle,
} from "react-icons/fa";

// Visual Assets
import youthmentoring from "../Assets/contributionImage/youth-mentoring.png";
import doctors from "../Assets/contributionImage/doctors.jpg";
import treePlantation from "../Assets/contributionImage/Treeplantation.jpg";
import animals from "../Assets/contributionImage/animals.jpg";
import donateFood from "../Assets/contributionImage/donateFood.jpg";
import childEdu from "../Assets/child-edu.jpg";
import fourthImage from "../Assets/homeImages/fourthImage.jpg";

import "./Work.css";

/**
 * Quantified Grassroots Impact Metrics
 */
const IMPACT_METRICS = [
  {
    id: "metric-education",
    count: 678,
    suffix: "+",
    title: "Education Milestones",
    description: "Underprivileged & special students equipped with study kits, books, and continuous mentorship.",
    icon: <FaGraduationCap aria-hidden="true" />,
    theme: "icon-theme--blue",
  },
  {
    id: "metric-health",
    count: 15000,
    suffix: "+",
    title: "Medical Aid Provided",
    description: "Free health checkups, vision tests, dental care, and medicine delivered in rural camps.",
    icon: <FaHandHoldingMedical aria-hidden="true" />,
    theme: "icon-theme--rose",
  },
  {
    id: "metric-trees",
    count: 1300,
    suffix: "+",
    title: "Trees Planted & Nurtured",
    description: "Native saplings planted and sustained across public grounds, schools, and green corridors.",
    icon: <FaTree aria-hidden="true" />,
    theme: "icon-theme--emerald",
  },
  {
    id: "metric-wildlife",
    count: 100,
    suffix: "+",
    title: "Wildlife Water Stations",
    description: "Permanent hydration basins installed to protect birds and animals during extreme summers.",
    icon: <FaPaw aria-hidden="true" />,
    theme: "icon-theme--amber",
  },
];

/**
 * Structured 4-Phase Operational Methodology
 */
const PROCESS_STEPS = [
  {
    step: "01",
    title: "On-Ground Assessment",
    description: "Conducting village-level surveys to pinpoint urgent shortages in healthcare, education, and nature conservation.",
    icon: <FaSearch aria-hidden="true" />,
  },
  {
    step: "02",
    title: "Youth Mobilization",
    description: "Uniting volunteer doctors, students, local leaders, and partner donors to organize targeted resources.",
    icon: <FaUsers aria-hidden="true" />,
  },
  {
    step: "03",
    title: "Direct Field Execution",
    description: "Deploying medical camps, distributing nutritional rations, planting native trees, and installing wildlife basins.",
    icon: <FaHandsHelping aria-hidden="true" />,
  },
  {
    step: "04",
    title: "Sustained Follow-Up",
    description: "Ensuring sapling growth, water basin refills, student academic monitoring, and ongoing patient care.",
    icon: <FaChartLine aria-hidden="true" />,
  },
];

/**
 * Core Initiatives / Contribution Areas
 */
const INITIATIVES_DATA = [
  {
    id: "edu",
    image: youthmentoring,
    tag: "Education",
    tagClass: "tag-blue",
    title: "Child Education & Mentoring",
    text: "Empowering underprivileged and special needs children with learning kits, school essentials, and holistic academic guidance.",
    route: "/education",
    ariaLabel: "Explore Child Education and Mentoring Initiative",
  },
  {
    id: "health",
    image: doctors,
    tag: "Healthcare",
    tagClass: "tag-rose",
    title: "Medical & Health Camps",
    text: "Delivering free multi-specialty checkups, dental care, vision tests, and vital medicines to marginalized rural communities.",
    route: "/health",
    ariaLabel: "Explore Medical and Health Camps Initiative",
  },
  {
    id: "tree",
    image: treePlantation,
    tag: "Environment",
    tagClass: "tag-emerald",
    title: "Tree Plantation & Greening",
    text: "Combating desertification and restoring local biodiversity through native afforestation drives and community tree care.",
    route: "/treeplantation",
    ariaLabel: "Explore Tree Plantation and Greening Initiative",
  },
  {
    id: "wildlife",
    image: animals,
    tag: "Wildlife",
    tagClass: "tag-amber",
    title: "Water for Wildlife",
    text: "Installing life-saving drinking water basins and feeding spots for wild animals, birds, and strays during peak summer heat.",
    route: "/waterwildlife",
    ariaLabel: "Explore Water for Wildlife Initiative",
  },
  {
    id: "food",
    image: donateFood,
    tag: "Relief",
    tagClass: "tag-orange",
    title: "Food Donation & Nutrition",
    text: "Distributing wholesome meals and emergency dry grocery kits to destitute families, elderly shelters, and marginalized groups.",
    route: "/foodDonation",
    ariaLabel: "Explore Food Donation and Nutrition Initiative",
  },
  {
    id: "extra",
    image: childEdu,
    tag: "Community",
    tagClass: "tag-purple",
    title: "Extra Activities & Drives",
    text: "Promoting social harmony through festive celebrations, youth skill development workshops, blood donation camps, and cleanliness drives.",
    route: "/extraActivity",
    ariaLabel: "Explore Community and Extra Activities Initiative",
  },
];

const Work = () => {
  const navigate = useNavigate();

  const handleCardClick = (route) => {
    navigate(route);
  };

  const handleCardKeyDown = (e, route) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      navigate(route);
    }
  };

  return (
    <div className="sh-work-wrapper" id="main-content">
      {/* ====================================================================
          1. Impact Metrics Section
          ==================================================================== */}
      <section
        className="sh-impact-section"
        aria-labelledby="impact-heading"
      >
        <div className="sh-work-container">
          <div className="sh-section-header">
            <span className="sh-badge">
              <FaHeart className="sh-badge-icon" aria-hidden="true" />
              Our Measurable Impact
            </span>
            <h2 id="impact-heading" className="sh-section-title">
              Real Change Powered by <span className="sh-title-highlight">Collective Youth Action</span>
            </h2>
            <p className="sh-section-desc">
              Every milestone achieved represents real lives touched, native ecosystems restored,
              and marginalized communities uplifted through transparent grassroots service.
            </p>
          </div>

          <div className="sh-impact-grid" role="list" aria-label="Key Impact Statistics">
            {IMPACT_METRICS.map((metric) => (
              <div
                key={metric.id}
                className="sh-impact-card"
                role="listitem"
              >
                <div className={`sh-impact-icon-wrapper ${metric.theme}`}>
                  {metric.icon}
                </div>
                <div className="sh-impact-number">
                  <CountUp
                    end={metric.count}
                    duration={2.5}
                    enableScrollSpy={true}
                    scrollSpyOnce={true}
                  />
                  <span className="sh-impact-number-accent">{metric.suffix}</span>
                </div>
                <h3 className="sh-impact-title">{metric.title}</h3>
                <p className="sh-impact-desc">{metric.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          2. The Way We Work (Methodology & Workflow)
          ==================================================================== */}
      <section
        className="sh-process-section"
        aria-labelledby="process-heading"
      >
        <div className="sh-work-container">
          <div className="sh-section-header">
            <span className="sh-badge">
              <FaCheckCircle className="sh-badge-icon" aria-hidden="true" />
              Our Methodology
            </span>
            <h2 id="process-heading" className="sh-section-title">
              The Way <span className="sh-title-highlight">We Work</span>
            </h2>
            <p className="sh-section-desc">
              From identifying urgent community shortages to sustained long-term follow-up,
              our transparent 4-stage operational framework maximizes lasting grassroots impact.
            </p>
          </div>

          {/* 4-Step Process Grid */}
          <div className="sh-process-grid" role="list" aria-label="How We Work Process Steps">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.step}
                className="sh-process-card"
                role="listitem"
              >
                <div className="sh-process-step-header">
                  <span className="sh-process-step-num">PHASE {step.step}</span>
                  <span className="sh-process-step-icon">{step.icon}</span>
                </div>
                <h3 className="sh-process-card-title">{step.title}</h3>
                <p className="sh-process-card-desc">{step.description}</p>
              </div>
            ))}
          </div>

          {/* Infographic Frame */}
          <div className="sh-showcase-container">
            <div className="sh-showcase-frame">
              <img
                src={fourthImage}
                alt="Infographic showcasing Sahakarya Pratishthan's community-driven methodology and workflow"
                className="sh-showcase-img"
                loading="lazy"
              />
              <div className="sh-showcase-meta">
                <span className="sh-showcase-caption">
                  <FaCheckCircle color="#059669" aria-hidden="true" />
                  Structured Community Action Model
                </span>
                <span className="sh-showcase-badge">Sustainable & Proven</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          3. Core Initiatives & Contribution Areas
          ==================================================================== */}
      <section
        className="sh-initiatives-section"
        aria-labelledby="initiatives-heading"
      >
        <div className="sh-work-container">
          <div className="sh-section-header">
            <span className="sh-badge">
              <FaHeart className="sh-badge-icon" aria-hidden="true" />
              Core Pillars of Service
            </span>
            <h2 id="initiatives-heading" className="sh-section-title">
              Our Key <span className="sh-title-highlight">Contributions</span>
            </h2>
            <p className="sh-section-desc">
              Explore our core departments tackling fundamental challenges across education,
              rural healthcare, environmental protection, and community welfare.
            </p>
          </div>

          <div
            className="sh-initiatives-grid"
            role="list"
            aria-label="Sahakarya Pratishthan Initiatives"
          >
            {INITIATIVES_DATA.map((item) => (
              <div
                key={item.id}
                className="sh-initiative-card"
                tabIndex={0}
                role="link"
                aria-label={item.ariaLabel}
                onClick={() => handleCardClick(item.route)}
                onKeyDown={(e) => handleCardKeyDown(e, item.route)}
              >
                <div className="sh-card-image-box">
                  <span className={`sh-card-tag ${item.tagClass}`}>
                    {item.tag}
                  </span>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="sh-card-img"
                    loading="lazy"
                  />
                </div>

                <div className="sh-card-body">
                  <h3 className="sh-card-title">{item.title}</h3>
                  <p className="sh-card-text">{item.text}</p>
                  <span className="sh-card-action">
                    <span>Explore Initiative</span>
                    <FaArrowRight
                      className="sh-card-action-arrow"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          4. Call To Action Banner
          ==================================================================== */}
      <section className="sh-work-cta-section" aria-label="Join Our Mission">
        <div className="sh-work-container">
          <div className="sh-work-cta-box">
            <h2 className="sh-cta-title">
              Be the Spark of Hope in Someone's Life
            </h2>
            <p className="sh-cta-subtitle">
              Your support empowers a child's education, provides life-saving water to forest wildlife,
              funds free healthcare camps, and feeds destitute families across Maharashtra.
            </p>
            <div className="sh-cta-button-group">
              <Link
                to="/donate-us"
                className="sh-btn-primary"
                aria-label="Donate to support Sahakarya Pratishthan's causes"
              >
                <FaHeart aria-hidden="true" />
                <span>Support a Cause / Donate</span>
              </Link>
              <Link
                to="/contact"
                className="sh-btn-secondary"
                aria-label="Contact Sahakarya Pratishthan to volunteer or partner"
              >
                <FaUsers aria-hidden="true" />
                <span>Become a Volunteer</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Work;
