import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import CountUp from "react-countup";
import { FaUsers, FaHeart, FaArrowRight } from "react-icons/fa";
import Navbar from "../../Navbar";
import Footer from "../../Footer";

import Tejaswini2 from "../../../Assets/Team/Tejaswini2.jpg";
import Vaishali from "../../../Assets/Team/Vaishali.jpg";
import akshayblacky from "../../../Assets/Team/akshayblacky.jpg";
import akshaypatil from "../../../Assets/Team/akshaypatil.jpg";
import amol from "../../../Assets/Team/amol.jpg";
import bhupesh from "../../../Assets/Team/bhupesh.jpg";
import chiku from "../../../Assets/Team/chiku.jpg";
import div from "../../../Assets/Team/div.jpg";
import gym from "../../../Assets/Team/gym.jpg";
import Himanshu from "../../../Assets/Team/Himanshu.jpg";
import jayu2 from "../../../Assets/Team/jayu2.jpg";
import kalyani2 from "../../../Assets/Team/kalyani2.jpg";
import mayur from "../../../Assets/Team/mayur.jpg";
import om from "../../../Assets/Team/om.jpg";
import Prasad from "../../../Assets/Team/Prasad.jpg";
import pravin2 from "../../../Assets/Team/pravin2.jpg";
import rana from "../../../Assets/Team/rana.jpg";
import sahil from "../../../Assets/Team/sahil.jpg";
import tejas2 from "../../../Assets/Team/tejas2.jpg";
import tejaspadvi from "../../../Assets/Team/tejaspadvi.jpg";
import yashBaba from "../../../Assets/Team/yashBaba.jpg";
import parth from "../../../Assets/Team/parth.jpg";
import Mane from "../../../Assets/Team/Mane.jpg";

import "./Team.css";

const TEAM_MEMBERS = [
  { id: "pravin-nikum", image: pravin2, title: "Pravin Nikum", text: "President", group: "leadership" },
  { id: "tejas-thakur", image: tejas2, title: "Teajs Thakur", text: "Vice-President", group: "leadership" },
  { id: "mayur-koli", image: mayur, title: "Mayur Koli", text: "Secretary", group: "leadership" },
  { id: "yash-salave", image: yashBaba, title: "Yash Salave", text: "Vice-Secretary", group: "leadership" },
  { id: "prasad-wani", image: Prasad, title: "Prasad Wani", text: "Treasurer", group: "leadership" },
  { id: "rudra-ahirrao", image: rana, title: "RudrapratapSing Ahirrao", text: "Working President", group: "leadership" },
  { id: "khushal-wagh", image: chiku, title: "Khushal Wagh", text: "Research Analyst", group: "operations" },
  { id: "rohit-aghav", image: om, title: "Rohit Aghav", text: "District Manager (Dhule)", group: "operations" },
  { id: "jayashree-kuwar", image: jayu2, title: "Jayashree Kuwar", text: "Social Media Analyst", group: "operations" },
  { id: "kalyani-patil", image: kalyani2, title: "Kalyani Patil", text: "Social Media Analyst", group: "operations" },
  { id: "akshay-patil-smm", image: akshayblacky, title: "Akshay Patil", text: "Social Media Manager", group: "operations" },
  { id: "amol-patil", image: amol, title: "Amol Patil", text: "Legal Advisor", group: "operations" },
  { id: "divesh-sonawane", image: div, title: "Divesh Sonawane", text: "Field Officer", group: "field" },
  { id: "bhupesh-patil", image: bhupesh, title: "Bhupesh Patil", text: "Field Officer", group: "field" },
  { id: "himanshu-patil", image: Himanshu, title: "Himanshu Patil", text: "Field Officer", group: "field" },
  { id: "tejas-padvi", image: tejaspadvi, title: "Tejas Padvi", text: "Field Officer", group: "field" },
  { id: "sahil-nagarale", image: sahil, title: "Sahil Nagarale", text: "Digital Creator", group: "operations" },
  { id: "akshay-patil-fo-1", image: akshaypatil, title: "Akshay Patil", text: "Field Officer", group: "field" },
  { id: "parth-patil", image: parth, title: "Parth Patil", text: "Field Officer", group: "field" },
  { id: "tejaswini-kotkar", image: Tejaswini2, title: "Tejaswini Kotkar", text: "Field Officer", group: "field" },
  { id: "vaishali-shrirao", image: Vaishali, title: "Vaishali Shrirao", text: "Digital Creator (YouTube)", group: "operations" },
  { id: "akshay-patil-fo-2", image: gym, title: "Akshay Patil", text: "Field Officer", group: "field" },
  { id: "akshay-mane", image: Mane, title: "Akshay Mane", text: "Field Officer", group: "field" },
];

const FILTERS = [
  { id: "all", label: "All Members" },
  { id: "leadership", label: "Leadership" },
  { id: "operations", label: "Operations & Media" },
  { id: "field", label: "Field Officers" },
];

const Team = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredMembers = useMemo(() => {
    if (activeFilter === "all") return TEAM_MEMBERS;
    return TEAM_MEMBERS.filter((m) => m.group === activeFilter);
  }, [activeFilter]);

  return (
    <>
      <Navbar />
      <main className="sh-team-page">
        {/* Hero Banner */}
        <section className="sh-team-hero" aria-labelledby="team-hero-heading">
          <div className="sh-team-hero-glow" aria-hidden="true" />
          <div className="sh-team-hero-content">
            <div className="sh-team-hero-icon" aria-hidden="true">
              <FaUsers />
            </div>
            <span className="sh-team-hero-badge">Our People</span>
            <h1 id="team-hero-heading" className="sh-team-hero-title">
              Meet Our Team
            </h1>
            <p className="sh-team-hero-subtitle">
              Passionate youth volunteers, coordinators, and field officers
              working together at the grassroots level across communities.
            </p>
            <span className="sh-team-count-pill">
              <CountUp end={TEAM_MEMBERS.length} duration={2} /> Active Team Members
            </span>
          </div>
        </section>

        {/* Filter Bar */}
        <div className="sh-team-filter-bar" role="region" aria-label="Filter team members by role">
          <div className="sh-team-container">
            <ul className="sh-team-filter-list">
              {FILTERS.map((filter) => {
                const count =
                  filter.id === "all"
                    ? TEAM_MEMBERS.length
                    : TEAM_MEMBERS.filter((m) => m.group === filter.id).length;
                return (
                  <li key={filter.id}>
                    <button
                      type="button"
                      onClick={() => setActiveFilter(filter.id)}
                      className={`sh-team-filter-btn ${
                        activeFilter === filter.id ? "is-active" : ""
                      }`}
                      aria-pressed={activeFilter === filter.id}
                    >
                      <span>{filter.label}</span>
                      <span>({count})</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Team Grid */}
        <section className="sh-team-grid-band" aria-label="Team members">
          <div className="sh-team-container">
            <div className="sh-team-grid">
              {filteredMembers.map((member) => (
                <article className="sh-team-card" key={member.id}>
                  <div className="sh-team-photo-box">
                    <img
                      src={member.image}
                      alt={`${member.title}, ${member.text}`}
                      className="sh-team-photo"
                      loading="lazy"
                    />
                  </div>
                  <div className="sh-team-card-body">
                    <h2 className="sh-team-member-name">{member.title}</h2>
                    <span className={`sh-team-role-pill sh-role--${member.group}`}>
                      {member.text}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Join Us CTA Band */}
        <section className="sh-team-cta-band" aria-labelledby="team-cta-heading">
          <div className="sh-team-container">
            <div className="sh-team-cta-box">
              <h2 id="team-cta-heading" className="sh-team-cta-title">
                Want to Serve With Us?
              </h2>
              <p className="sh-team-cta-desc">
                Join our growing youth movement on the ground or support our
                ongoing education, healthcare, food relief, and nature drives.
              </p>
              <div className="sh-team-cta-actions">
                <Link to="/contact" className="sh-team-btn-primary">
                  <FaUsers aria-hidden="true" />
                  <span>Become a Volunteer</span>
                </Link>
                <Link to="/donate-us" className="sh-team-btn-secondary">
                  <FaHeart aria-hidden="true" />
                  <span>Support a Cause</span>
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

export default Team;
