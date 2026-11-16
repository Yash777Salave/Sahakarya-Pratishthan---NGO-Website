/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useState, useEffect, useRef, useCallback } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  FaChevronDown,
  FaTimes,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import Logo from "../Assets/SahakaryaLOGO.png";
import { NAV_ITEMS, CTA_CONFIG, CONTACT_INFO } from "./navData";
import "./Navbar.css";

/**
 * Modern, fully responsive, accessible Header Navigation Bar
 * Follows WCAG 2.1 AA guidelines, supports keyboard navigation,
 * touch gestures, sticky/frosted glass transitions, and smooth animations.
 */
const Navbar = ({
  sticky = true,
  transparentUntilScroll = false,
  scrollThreshold = 20,
  brandLogo = Logo,
  brandName = "Sahakarya Pratishthan",
  tagline = "सेवा सहकार्य समर्पण",
  navItems = NAV_ITEMS,
  ctaConfig = CTA_CONFIG,
  contactInfo = CONTACT_INFO,
  className = "",
}) => {
  const location = useLocation();

  // Scroll & Sticky state
  const [isScrolled, setIsScrolled] = useState(false);

  // Desktop Dropdown state
  const [activeDropdown, setActiveDropdown] = useState(null);
  const closeTimerRef = useRef(null);

  // Mobile Drawer state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMobileAccordions, setExpandedMobileAccordions] = useState({});

  // Element Refs for Accessibility & Focus Management
  const headerRef = useRef(null);
  const dropdownRef = useRef(null);
  const dropdownTriggerRef = useRef({});
  const hamburgerRef = useRef(null);
  const drawerCloseRef = useRef(null);

  // ---------------------------------------------------------------------------
  // 1. Scroll Handler (Sticky & Elevation Transition)
  // ---------------------------------------------------------------------------
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrolled = window.scrollY > scrollThreshold;
          setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));
          ticking = false;
        });
        ticking = true;
      }
    };

    // Run on initial mount
    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [scrollThreshold]);

  // ---------------------------------------------------------------------------
  // 2. Prevent Background Scroll when Mobile Drawer is Open
  // ---------------------------------------------------------------------------
  useEffect(() => {
    const originalStyle = window.getComputedStyle(document.body).overflow;
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = originalStyle;
    };
  }, [mobileMenuOpen]);

  // ---------------------------------------------------------------------------
  // 3. Auto-close Menus on Route Change
  // ---------------------------------------------------------------------------
  useEffect(() => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // ---------------------------------------------------------------------------
  // 4. Handle Window Resize (Reset Mobile State on Desktop Breakpoint)
  // ---------------------------------------------------------------------------
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [mobileMenuOpen]);

  // ---------------------------------------------------------------------------
  // 5. Click-Outside & Escape Key Listeners
  // ---------------------------------------------------------------------------
  useEffect(() => {
    const handleClickOutside = (event) => {
      // If desktop dropdown is open and clicked outside
      if (
        activeDropdown &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setActiveDropdown(null);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        if (mobileMenuOpen) {
          setMobileMenuOpen(false);
          hamburgerRef.current?.focus();
        } else if (activeDropdown) {
          const trigger = dropdownTriggerRef.current[activeDropdown];
          setActiveDropdown(null);
          trigger?.focus();
        }
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside, { passive: true });
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeDropdown, mobileMenuOpen]);

  // ---------------------------------------------------------------------------
  // 6. Desktop Dropdown Handlers (Hover with Graceful Delay & Click)
  // ---------------------------------------------------------------------------
  const handleDropdownMouseEnter = useCallback((itemId) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setActiveDropdown(itemId);
  }, []);

  const handleDropdownMouseLeave = useCallback(() => {
    closeTimerRef.current = setTimeout(() => {
      setActiveDropdown(null);
      closeTimerRef.current = null;
    }, 180);
  }, []);

  const handleDropdownToggle = useCallback((itemId) => {
    setActiveDropdown((prev) => (prev === itemId ? null : itemId));
  }, []);

  // ---------------------------------------------------------------------------
  // 7. Mobile Drawer & Accordion Handlers
  // ---------------------------------------------------------------------------
  const toggleMobileMenu = useCallback(() => {
    setMobileMenuOpen((prev) => {
      const next = !prev;
      if (next) {
        setTimeout(() => drawerCloseRef.current?.focus(), 150);
      } else {
        setTimeout(() => hamburgerRef.current?.focus(), 150);
      }
      return next;
    });
  }, []);

  const toggleMobileAccordion = useCallback((itemId) => {
    setExpandedMobileAccordions((prev) => ({
      ...prev,
      [itemId]: !prev[itemId],
    }));
  }, []);

  // ---------------------------------------------------------------------------
  // 8. Active Route Helpers
  // ---------------------------------------------------------------------------
  const isPathActive = useCallback(
    (path) => {
      if (path === "/") {
        return location.pathname === "/";
      }
      return location.pathname === path;
    },
    [location.pathname]
  );

  const isDropdownParentActive = useCallback(
    (children) => {
      if (!Array.isArray(children)) return false;
      return children.some((child) => location.pathname === child.path);
    },
    [location.pathname]
  );

  // Keyboard navigation inside dropdown menu items
  const handleDropdownKeyDown = (e, items, index) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const nextIndex = (index + 1) % items.length;
      const nextItem = document.getElementById(`dropdown-card-${items[nextIndex].id}`);
      nextItem?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prevIndex = (index - 1 + items.length) % items.length;
      const prevItem = document.getElementById(`dropdown-card-${items[prevIndex].id}`);
      prevItem?.focus();
    }
  };

  return (
    <>
      {/* Skip to Main Content Link for Keyboard Accessibility (WCAG 2.1 AA) */}
      <a href="#main-content" className="sahakarya-skip-link">
        Skip to main content
      </a>

      {/* Main Header Container */}
      <header
        ref={headerRef}
        role="banner"
        className={`sahakarya-header ${
          sticky ? "sahakarya-header--sticky" : "sahakarya-header--static"
        } ${isScrolled ? "sahakarya-header--scrolled" : ""} ${
          transparentUntilScroll ? "sahakarya-header--transparent" : ""
        } ${className}`}
      >
        <div className="sahakarya-header-container">
          {/* Logo Section */}
          <Link
            to="/"
            className="sahakarya-brand-link"
            aria-label={`${brandName} - Return to Homepage`}
          >
            <img
              src={brandLogo}
              alt={brandName}
              className="sahakarya-brand-logo"
            />
            <div className="sahakarya-brand-meta">
              <span className="sahakarya-brand-title">{brandName}</span>
              <span className="sahakarya-brand-subtitle">{tagline}</span>
            </div>
          </Link>

          {/* Desktop Primary Navigation */}
          <nav
            className="sahakarya-nav"
            role="navigation"
            aria-label="Main Navigation"
          >
            <ul className="sahakarya-nav-list" role="menubar">
              {navItems.map((item) => {
                // Dropdown Item (e.g. Our Initiatives)
                if (item.isDropdown && item.children) {
                  const isOpen = activeDropdown === item.id;
                  const isParentActive = isDropdownParentActive(item.children);

                  return (
                    <li
                      key={item.id}
                      className={`sahakarya-nav-item ${
                        isOpen ? "sahakarya-nav-item--open" : ""
                      }`}
                      role="none"
                      onMouseEnter={() => handleDropdownMouseEnter(item.id)}
                      onMouseLeave={handleDropdownMouseLeave}
                      ref={isOpen ? dropdownRef : null}
                    >
                      <button
                        type="button"
                        id={`trigger-${item.id}`}
                        ref={(el) => (dropdownTriggerRef.current[item.id] = el)}
                        className={`sahakarya-dropdown-trigger ${
                          isParentActive ? "sahakarya-active" : ""
                        }`}
                        aria-haspopup="true"
                        aria-expanded={isOpen}
                        aria-controls={`dropdown-menu-${item.id}`}
                        onClick={() => handleDropdownToggle(item.id)}
                        onKeyDown={(e) => {
                          if (e.key === "ArrowDown" && isOpen) {
                            e.preventDefault();
                            const firstCard = document.getElementById(
                              `dropdown-card-${item.children[0].id}`
                            );
                            firstCard?.focus();
                          }
                        }}
                      >
                        <span>{item.label}</span>
                        <span className="sahakarya-dropdown-arrow" aria-hidden="true">
                          <FaChevronDown />
                        </span>
                      </button>

                      {/* Dropdown Flyout Card */}
                      <div
                        id={`dropdown-menu-${item.id}`}
                        className="sahakarya-dropdown-menu"
                        role="menu"
                        aria-labelledby={`trigger-${item.id}`}
                      >
                        <div className="sahakarya-dropdown-header">
                          <span className="sahakarya-dropdown-title">
                            Key Initiatives & Programs
                          </span>
                          <span className="sahakarya-dropdown-badge">
                            {item.children.length} Programs
                          </span>
                        </div>

                        <ul className="sahakarya-dropdown-grid" role="none">
                          {item.children.map((child, index) => {
                            const isChildActive = isPathActive(child.path);

                            return (
                              <li key={child.id} role="none">
                                <Link
                                  id={`dropdown-card-${child.id}`}
                                  to={child.path}
                                  className={`sahakarya-dropdown-card ${
                                    isChildActive ? "sahakarya-active" : ""
                                  }`}
                                  role="menuitem"
                                  aria-current={isChildActive ? "page" : undefined}
                                  onClick={() => setActiveDropdown(null)}
                                  onKeyDown={(e) =>
                                    handleDropdownKeyDown(e, item.children, index)
                                  }
                                >
                                  <div
                                    className={`sahakarya-card-icon badge--${
                                      child.badgeColor || "amber"
                                    }`}
                                  >
                                    {child.icon}
                                  </div>
                                  <div className="sahakarya-card-content">
                                    <div className="sahakarya-card-heading">
                                      <span className="sahakarya-card-label">
                                        {child.label}
                                      </span>
                                      {child.badge && (
                                        <span
                                          className={`sahakarya-category-pill badge--${
                                            child.badgeColor || "amber"
                                          }`}
                                        >
                                          {child.badge}
                                        </span>
                                      )}
                                    </div>
                                    <p className="sahakarya-card-desc">
                                      {child.description}
                                    </p>
                                  </div>
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </li>
                  );
                }

                // Standard Nav Link (Home, About, Team, Contact)
                const isActive = isPathActive(item.path);
                return (
                  <li key={item.id} className="sahakarya-nav-item" role="none">
                    <NavLink
                      to={item.path}
                      className={({ isActive: navIsActive }) =>
                        `sahakarya-nav-link ${
                          navIsActive || isActive ? "sahakarya-active" : ""
                        }`
                      }
                      role="menuitem"
                      aria-current={isActive ? "page" : undefined}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Desktop Call-to-Action Button */}
          <div className="sahakarya-cta-wrapper">
            <Link
              to={ctaConfig.path}
              className="sahakarya-cta-button"
              aria-label={ctaConfig.ariaLabel}
            >
              <span className="sahakarya-cta-icon" aria-hidden="true">
                {ctaConfig.icon}
              </span>
              <span>{ctaConfig.label}</span>
            </Link>
          </div>

          {/* Mobile Hamburger Button with 3 morphing lines */}
          <button
            type="button"
            ref={hamburgerRef}
            className="sahakarya-hamburger"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="sahakarya-mobile-drawer"
            onClick={toggleMobileMenu}
          >
            <span className="sahakarya-hamburger-line" aria-hidden="true" />
            <span className="sahakarya-hamburger-line" aria-hidden="true" />
            <span className="sahakarya-hamburger-line" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer Backdrop Overlay */}
      <div
        className={`sahakarya-backdrop ${
          mobileMenuOpen ? "sahakarya-backdrop--open" : ""
        }`}
        aria-hidden="true"
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* Mobile Off-Canvas Drawer Menu */}
      <aside
        id="sahakarya-mobile-drawer"
        className={`sahakarya-mobile-drawer ${
          mobileMenuOpen ? "sahakarya-mobile-drawer--open" : ""
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation Menu"
      >
        {/* Drawer Header */}
        <div className="sahakarya-drawer-header">
          <Link
            to="/"
            className="sahakarya-brand-link"
            onClick={() => setMobileMenuOpen(false)}
            aria-label={`${brandName} - Return to Homepage`}
          >
            <img
              src={brandLogo}
              alt={brandName}
              className="sahakarya-drawer-logo"
            />
          </Link>
          <button
            type="button"
            ref={drawerCloseRef}
            className="sahakarya-drawer-close"
            aria-label="Close mobile navigation"
            onClick={() => setMobileMenuOpen(false)}
          >
            <FaTimes aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Navigation Links */}
        <div className="sahakarya-drawer-body">
          <nav aria-label="Mobile Main Navigation">
            <ul className="sahakarya-mobile-nav-list">
              {navItems.map((item) => {
                if (item.isDropdown && item.children) {
                  const isExpanded = !!expandedMobileAccordions[item.id];
                  const isParentActive = isDropdownParentActive(item.children);

                  return (
                    <li key={item.id} className="sahakarya-mobile-nav-item">
                      <button
                        type="button"
                        className={`sahakarya-mobile-accordion-trigger ${
                          isParentActive ? "sahakarya-active" : ""
                        }`}
                        aria-expanded={isExpanded}
                        aria-controls={`mobile-sub-${item.id}`}
                        onClick={() => toggleMobileAccordion(item.id)}
                      >
                        <span className="sahakarya-accordion-title">
                          <span className="sahakarya-mobile-nav-icon">
                            {item.icon || <FaChevronDown />}
                          </span>
                          <span>{item.label}</span>
                        </span>
                        <span className="sahakarya-accordion-arrow" aria-hidden="true">
                          <FaChevronDown />
                        </span>
                      </button>

                      {/* Expandable Accordion Panel */}
                      <div
                        id={`mobile-sub-${item.id}`}
                        className={`sahakarya-mobile-accordion-panel ${
                          isExpanded ? "sahakarya-mobile-accordion-panel--open" : ""
                        }`}
                      >
                        {item.children.map((child) => {
                          const isChildActive = isPathActive(child.path);
                          return (
                            <Link
                              key={child.id}
                              to={child.path}
                              className={`sahakarya-mobile-sublink ${
                                isChildActive ? "sahakarya-active" : ""
                              }`}
                              aria-current={isChildActive ? "page" : undefined}
                              onClick={() => setMobileMenuOpen(false)}
                            >
                              <span className="sahakarya-sublink-icon">
                                {child.icon}
                              </span>
                              <span>{child.label}</span>
                            </Link>
                          );
                        })}
                      </div>
                    </li>
                  );
                }

                const isActive = isPathActive(item.path);
                return (
                  <li key={item.id} className="sahakarya-mobile-nav-item">
                    <Link
                      to={item.path}
                      className={`sahakarya-mobile-nav-link ${
                        isActive ? "sahakarya-active" : ""
                      }`}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <span className="sahakarya-mobile-nav-icon">
                        {item.icon}
                      </span>
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* Drawer Footer with CTA & Contact Shortcut */}
        <div className="sahakarya-drawer-footer">
          <Link
            to={ctaConfig.path}
            className="sahakarya-mobile-cta"
            onClick={() => setMobileMenuOpen(false)}
            aria-label={ctaConfig.ariaLabel}
          >
            <span aria-hidden="true">{ctaConfig.icon}</span>
            <span>{ctaConfig.label}</span>
          </Link>

          <div className="sahakarya-drawer-contact">
            <a
              href={`tel:${contactInfo.phone}`}
              className="sahakarya-drawer-contact-item"
            >
              <FaPhoneAlt aria-hidden="true" />
              <span>{contactInfo.phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${contactInfo.email}`}
              className="sahakarya-drawer-contact-item"
            >
              <FaEnvelope aria-hidden="true" />
              <span>{contactInfo.email}</span>
            </a>
            <div className="sahakarya-drawer-contact-item">
              <FaMapMarkerAlt aria-hidden="true" />
              <span>{contactInfo.address}</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Navbar;
