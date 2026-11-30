import "./Services.css";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaCode,
  FaLayerGroup,
  FaMobileAlt,
  FaMicrochip,
  FaPenNib,
  FaBullhorn,
} from "react-icons/fa";
import { FiArrowRight, FiLayers } from "react-icons/fi";

const services = [
  {
    icon: <FaCode />,
    title: "Website Development",
    description:
      "Professional business, corporate, portfolio and eCommerce websites with modern responsive design.",
    to: "/services/website-development",
    theme: "violet",
    deco: "laptop",
  },
  {
    icon: <FaLayerGroup />,
    title: "Web Application Development",
    description:
      "Custom ERP, CRM, HRMS, Admin Panels and enterprise web applications tailored for your business.",
    to: "/services/custom-software-development",
    theme: "cyan",
    deco: "dashboard",
  },
  {
    icon: <FaMobileAlt />,
    title: "Mobile App Development",
    description:
      "Android and cross-platform mobile applications with excellent performance and user experience.",
    to: "/services/application-development",
    theme: "violet",
    deco: "mobile",
  },
  {
    icon: <FaMicrochip />,
    title: "AI Solutions",
    description:
      "AI chatbots, automation systems, intelligent assistants and business productivity solutions.",
    to: "/services",
    theme: "cyan",
    deco: "wave",
  },
  {
    icon: <FaPenNib />,
    title: "UI / UX Design",
    description:
      "Modern user interfaces and seamless digital experiences focused on usability and conversion.",
    to: "/services/graphic-design",
    theme: "violet",
    deco: "canvas",
  },
  {
    icon: <FaBullhorn />,
    title: "Digital Marketing",
    description:
      "SEO, social media marketing, branding and digital campaigns that accelerate business growth.",
    to: "/services/digital-marketing",
    theme: "cyan",
    deco: "chart",
  },
];

function CardDecoration({ type }) {
  if (type === "laptop") {
    return (
      <svg className="hsc-deco" viewBox="0 0 140 100" fill="none" aria-hidden="true">
        <rect x="26" y="14" width="94" height="58" rx="6" stroke="currentColor" strokeWidth="1.5" />
        <line x1="34" y1="26" x2="66" y2="26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <rect x="34" y="34" width="44" height="24" rx="3" stroke="currentColor" strokeWidth="1.2" />
        <path d="M16 78 L128 78 L118 88 L26 88 Z" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    );
  }
  if (type === "dashboard") {
    return (
      <svg className="hsc-deco" viewBox="0 0 140 100" fill="none" aria-hidden="true">
        <rect x="18" y="14" width="106" height="70" rx="7" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="28" cy="23" r="2" fill="currentColor" />
        <circle cx="35" cy="23" r="2" fill="currentColor" />
        <circle cx="42" cy="23" r="2" fill="currentColor" />
        <line x1="18" y1="31" x2="124" y2="31" stroke="currentColor" strokeWidth="1.2" />
        <rect x="26" y="39" width="38" height="36" rx="4" stroke="currentColor" strokeWidth="1.2" />
        <line x1="72" y1="44" x2="114" y2="44" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="72" y1="54" x2="104" y2="54" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="72" y1="64" x2="96" y2="64" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === "mobile") {
    return (
      <svg className="hsc-deco" viewBox="0 0 140 100" fill="none" aria-hidden="true">
        <g transform="rotate(8 78 50)">
          <rect x="48" y="10" width="54" height="84" rx="10" stroke="currentColor" strokeWidth="1.6" />
          <line x1="66" y1="18" x2="84" y2="18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="56" y="28" width="38" height="24" rx="4" stroke="currentColor" strokeWidth="1.2" />
          <line x1="56" y1="62" x2="90" y2="62" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="56" y1="71" x2="82" y2="71" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </g>
      </svg>
    );
  }
  if (type === "wave") {
    return (
      <svg className="hsc-deco" viewBox="0 0 140 100" fill="none" aria-hidden="true">
        <path d="M12 64 C38 28, 66 84, 94 42 C110 20, 126 36, 134 26" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 76 C44 42, 74 90, 102 52 C116 34, 128 48, 134 40" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.65" />
        <circle cx="94" cy="42" r="3.5" fill="currentColor" />
      </svg>
    );
  }
  if (type === "canvas") {
    return (
      <svg className="hsc-deco" viewBox="0 0 140 100" fill="none" aria-hidden="true">
        <rect x="22" y="16" width="98" height="68" rx="6" stroke="currentColor" strokeWidth="1.5" />
        <path d="M34 68 L54 42 L72 60 L90 36 L108 68 Z" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="48" cy="32" r="5" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    );
  }
  return (
    <svg className="hsc-deco" viewBox="0 0 140 100" fill="none" aria-hidden="true">
      <rect x="28" y="62" width="12" height="22" rx="2" stroke="currentColor" strokeWidth="1.4" />
      <rect x="48" y="50" width="12" height="34" rx="2" stroke="currentColor" strokeWidth="1.4" />
      <rect x="68" y="38" width="12" height="46" rx="2" stroke="currentColor" strokeWidth="1.4" />
      <rect x="88" y="26" width="12" height="58" rx="2" stroke="currentColor" strokeWidth="1.4" />
      <path d="M24 52 L54 36 L78 24 L108 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M98 12 L110 13 L105 24" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Services() {
  return (
    <section className="services-section">
      {/* Ambient Background Glows */}
      <div className="home-services-bg" aria-hidden="true">
        <div className="home-services-glow home-services-glow-tl"></div>
        <div className="home-services-glow home-services-glow-tr"></div>
        <div className="home-services-glow home-services-glow-br"></div>
      </div>

      <div className="home-services-container">
        {/* Centered Header */}
        <motion.div
          className="services-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <span className="home-services-badge">
            <FiLayers aria-hidden="true" />
            <span>OUR SERVICES</span>
          </span>

          <h2>
            Complete Digital Solutions
            <br />
            <span className="home-services-highlight">For Modern Businesses</span>
          </h2>

          <p>
            From websites and enterprise software to AI-powered products, we
            help businesses build, automate and scale with confidence.
          </p>

          <span className="home-services-divider" aria-hidden="true"></span>
        </motion.div>

        {/* 3x2 Responsive Grid */}
        <div className="home-services-grid">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className={`home-service-card home-service-card--${service.theme}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
            >
              <Link
                to={service.to}
                className="home-service-link"
                aria-label={`Explore ${service.title}`}
              >
                <CardDecoration type={service.deco} />

                <div className="home-service-icon">{service.icon}</div>

                <div className="home-service-body">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>

                <div className="home-service-footer">
                  <span className="home-service-arrow" aria-hidden="true">
                    <FiArrowRight />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
