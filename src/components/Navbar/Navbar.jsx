import { useEffect, useState, useRef } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaBars,
  FaTimes,
  FaChevronDown
} from "react-icons/fa";

import logo from "../../assets/logos/CraffixWeb-Logo.png";
import navLinks from "./NavLinks";
import { useAuth } from "../../context/useAuth";
import "./Navbar.css";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null); // "software" | "resources" | null
  const [mobileExpanded, setMobileExpanded] = useState({
    software: false,
    resources: false,
  });
  const timeoutRef = useRef(null);
  const dropdownRef = useRef(null);

  const navigate = useNavigate();
  const location = useLocation();
  const { currentUser, isAuthenticated } = useAuth();

  const isSoftwareActive =
    location.pathname.startsWith("/services") ||
    location.pathname.startsWith("/works") ||
    location.pathname.startsWith("/products") ||
    location.pathname === "/software";

  const isResourcesActive =
    location.pathname.startsWith("/blog") ||
    location.pathname.startsWith("/case-studies") ||
    location.pathname === "/resources";

  // Ensure dropdown closes automatically upon route navigation
  useEffect(() => {
    setActiveDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        activeDropdown &&
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target)
      ) {
        setActiveDropdown(null);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeDropdown]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleDropdownEnter = (type) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setActiveDropdown(type);
  };

  const handleDropdownLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 180);
  };

  const toggleDropdown = (type) => {
    setActiveDropdown((prev) => (prev === type ? null : type));
  };

  const toggleMobileDropdown = (type) => {
    setMobileExpanded((prev) => ({
      ...prev,
      [type]: !prev[type],
    }));
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenu) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenu]);

  const closeMenu = () => {
    setMobileMenu(false);
    setMobileExpanded({ software: false, resources: false });
  };

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.45 }}
        className={`navbar ${scrolled ? "navbar-scroll" : ""} ${mobileMenu ? "navbar-hidden" : ""}`}
      >
        <div className="navbar-container">

          {/* Logo */}

          <NavLink
            to="/"
            className="logo"
            onMouseEnter={() => {
              if (timeoutRef.current) clearTimeout(timeoutRef.current);
              setActiveDropdown(null);
            }}
          >

            <img
              src={logo}
              alt="CraffixWeb"
              className="logo-image"
            />

            <div className="logo-content">
              <h2>CraffixWeb</h2>
              <span>Technologies</span>
            </div>

          </NavLink>

          {/* Desktop Menu */}

          <nav className="nav-menu">

            {navLinks.map((item) => {
              if (item.hasDropdown) {
                const isItemActive =
                  item.dropdownType === "software"
                    ? isSoftwareActive
                    : isResourcesActive;

                const isDropdownOpen = activeDropdown === item.dropdownType;

                return (
                  <div
                    key={item.title}
                    ref={isDropdownOpen ? dropdownRef : null}
                    className="nav-item-dropdown"
                    onMouseEnter={() => handleDropdownEnter(item.dropdownType)}
                    onMouseLeave={handleDropdownLeave}
                  >
                    <button
                      type="button"
                      className={`nav-link nav-dropdown-btn ${
                        isItemActive ? "active" : ""
                      }`}
                      onClick={() => toggleDropdown(item.dropdownType)}
                      aria-expanded={isDropdownOpen}
                      aria-haspopup="true"
                      aria-controls={`${item.dropdownType}-dropdown-panel`}
                      onKeyDown={(e) => {
                        if (e.key === "Escape") setActiveDropdown(null);
                      }}
                    >
                      <span>{item.title}</span>
                      <FaChevronDown
                        className={`dropdown-chevron ${
                          isDropdownOpen ? "rotate" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {isDropdownOpen && (
                        <motion.div
                          id={`${item.dropdownType}-dropdown-panel`}
                          className="resources-dropdown-panel"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.18, ease: "easeOut" }}
                          role="menu"
                          aria-label={item.title}
                        >
                          <div className="resources-dropdown-header">
                            <span className="resources-dropdown-label">
                              {item.title}
                            </span>
                          </div>
                          <div className="resources-dropdown-grid">
                            {item.dropdownItems.map((subItem) => (
                              <NavLink
                                key={subItem.title}
                                to={subItem.path}
                                className={({ isActive }) =>
                                  isActive
                                    ? "dropdown-col-link active"
                                    : "dropdown-col-link"
                                }
                                onClick={() => setActiveDropdown(null)}
                                role="menuitem"
                              >
                                <span className="dropdown-col-title">
                                  {subItem.title}
                                </span>
                                <p className="dropdown-col-desc">
                                  {subItem.description}
                                </p>
                              </NavLink>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.title}
                  to={item.path}
                  className={({ isActive }) =>
                    isActive ? "nav-link active" : "nav-link"
                  }
                  onMouseEnter={() => {
                    if (timeoutRef.current) clearTimeout(timeoutRef.current);
                    setActiveDropdown(null);
                  }}
                >
                  {item.title}
                </NavLink>
              );
            })}

          </nav>

          {/* Internal Portal Quick Access (Only when authenticated internally) */}
          {isAuthenticated && currentUser && (
            <NavLink
              to={currentUser.role === "admin" ? "/admin" : "/portal"}
              className="nav-auth-pill"
              title={`Internal Session: ${currentUser.name} (${currentUser.role})`}
            >
              <span className="auth-avatar-dot"></span>
              <span className="auth-user-name">
                {currentUser.role === "admin" ? "Admin Console" : "My Portal"}
              </span>
            </NavLink>
          )}

          {/* CTA */}

          <button
            className="consult-btn"
            onClick={() => navigate("/book-consultation")}
            onMouseEnter={() => {
              if (timeoutRef.current) clearTimeout(timeoutRef.current);
              setActiveDropdown(null);
            }}
          >
            Book Consultation
          </button>

          {/* Mobile Menu */}

          <button
            className="menu-btn"
            onClick={() =>
              setMobileMenu(true)
            }
          >
            <FaBars />
          </button>

        </div>
      </motion.header>

      {/* Overlay */}

      <AnimatePresence>

        {mobileMenu && (

          <>
            <motion.div
              className="mobile-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
            />

            <motion.aside
              className="mobile-sidebar"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 28,
              }}
            >

              <div className="mobile-top">

                <div className="mobile-logo">

                  <img
                    src={logo}
                    alt="CraffixWeb"
                  />

                  <div>
                    <h3>CraffixWeb</h3>
                    <span>Technologies</span>
                  </div>

                </div>

                <button
                  className="close-btn"
                  onClick={closeMenu}
                >
                  <FaTimes />
                </button>

              </div>

              <nav className="mobile-links">

                {navLinks.map((item) => {
                  if (item.hasDropdown) {
                    const isItemActive =
                      item.dropdownType === "software"
                        ? isSoftwareActive
                        : isResourcesActive;

                    const isExpanded =
                      mobileExpanded[item.dropdownType];

                    return (
                      <div key={item.title} className="mobile-dropdown-group">
                        <button
                          type="button"
                          className={`mobile-link mobile-dropdown-trigger ${
                            isItemActive ? "active" : ""
                          }`}
                          onClick={() => toggleMobileDropdown(item.dropdownType)}
                          aria-expanded={isExpanded}
                        >
                          <span>{item.title}</span>
                          <FaChevronDown
                            className={`mobile-chevron ${
                              isExpanded ? "rotate" : ""
                            }`}
                          />
                        </button>

                        <AnimatePresence>
                          {isExpanded && (
                            <motion.div
                              className="mobile-submenu"
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.25 }}
                            >
                              {item.dropdownItems.map((subItem) => (
                                <NavLink
                                  key={subItem.title}
                                  to={subItem.path}
                                  onClick={closeMenu}
                                  className={({ isActive }) =>
                                    isActive
                                      ? "mobile-sublink active"
                                      : "mobile-sublink"
                                  }
                                >
                                  <div className="mobile-sublink-text">
                                    <span className="sublink-title">
                                      {subItem.title}
                                    </span>
                                    <span className="sublink-desc">
                                      {subItem.description}
                                    </span>
                                  </div>
                                </NavLink>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  }

                  return (
                    <NavLink
                      key={item.title}
                      to={item.path}
                      onClick={closeMenu}
                      className={({ isActive }) =>
                        isActive
                          ? "mobile-link active"
                          : "mobile-link"
                      }
                    >
                      {item.title}
                    </NavLink>
                  );
                })}

                {isAuthenticated && currentUser && (
                  <NavLink
                    to={currentUser.role === "admin" ? "/admin" : "/portal"}
                    onClick={closeMenu}
                    className="mobile-link"
                    style={{ color: "#38bdf8", fontWeight: 600 }}
                  >
                    {currentUser.role === "admin" ? "Admin Console" : "My Events Portal"} ({currentUser.name})
                  </NavLink>
                )}

              </nav>

              <button
                className="mobile-consult-btn"
                onClick={() => {
                  navigate("/book-consultation");
                  closeMenu();
                }}
              >
                Book Consultation
              </button>

            </motion.aside>
          </>

        )}

      </AnimatePresence>
    </>
  );
}

export default Navbar;