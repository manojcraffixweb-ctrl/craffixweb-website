import {
  FiUsers,
  FiTarget,
  FiLayers,
  FiMonitor,
} from "react-icons/fi";
import "./Hero.css";
import HeroButtons from "./HeroButtons";
import UpcomingEventHeroCard from "./UpcomingEventHeroCard";

function RocketIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      width="28"
      height="28"
    >
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
    </svg>
  );
}

const HERO_FEATURES = [
  { line1: "Team", line2: "Collaboration", Icon: FiUsers, accent: "cyan" },
  { line1: "Real-world", line2: "Problems", Icon: FiTarget, accent: "cyan" },
  { line1: "Practical", line2: "Solutions", Icon: FiLayers, accent: "purple" },
  { line1: "Working", line2: "MVP", Icon: FiMonitor, accent: "cyan" },
  { line1: "Product", line2: "Potential", Icon: RocketIcon, accent: "purple" },
];

function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg" aria-hidden="true" />

      {/* Flowing layered neon wave ribbons along bottom edge */}
      <div className="hero-waves-wrap" aria-hidden="true">
        <svg
          className="hero-waves-svg"
          viewBox="0 0 1440 150"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="waveCyanFill" x1="0" y1="20" x2="920" y2="150" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00D9F5" stopOpacity="0.28" />
              <stop offset="55%" stopColor="#168BFF" stopOpacity="0.09" />
              <stop offset="100%" stopColor="#020B1D" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="wavePurpleFill" x1="480" y1="40" x2="1440" y2="150" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#020B1D" stopOpacity="0" />
              <stop offset="48%" stopColor="#168BFF" stopOpacity="0.11" />
              <stop offset="100%" stopColor="#A638FF" stopOpacity="0.34" />
            </linearGradient>
            <linearGradient id="waveCyanLeft" x1="0" y1="50" x2="980" y2="100" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00D9F5" stopOpacity="1" />
              <stop offset="52%" stopColor="#168BFF" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#03152B" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="waveBlueCenter" x1="120" y1="90" x2="1320" y2="90" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00D9F5" stopOpacity="0" />
              <stop offset="48%" stopColor="#168BFF" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#A638FF" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="wavePurpleRight" x1="460" y1="100" x2="1440" y2="20" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#03152B" stopOpacity="0" />
              <stop offset="42%" stopColor="#168BFF" stopOpacity="0.62" />
              <stop offset="100%" stopColor="#A638FF" stopOpacity="1" />
            </linearGradient>
            <filter id="reactWaveGlow">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <path
            d="M0 18 C250 116, 560 132, 980 94 L980 150 L0 150 Z"
            fill="url(#waveCyanFill)"
          />
          <path
            d="M440 122 C860 136, 1200 78, 1440 12 L1440 150 L440 150 Z"
            fill="url(#wavePurpleFill)"
          />

          <path
            className="hero-wave-path wave-1"
            d="M0 18 C250 116, 560 132, 980 94"
            stroke="url(#waveCyanLeft)"
            strokeWidth="3"
            filter="url(#reactWaveGlow)"
          />
          <path
            className="hero-wave-path wave-2"
            d="M110 104 C430 48, 790 136, 1280 86"
            stroke="url(#waveBlueCenter)"
            strokeWidth="1.9"
          />
          <path
            className="hero-wave-path wave-3"
            d="M440 122 C860 136, 1200 78, 1440 12"
            stroke="url(#wavePurpleRight)"
            strokeWidth="3"
            filter="url(#reactWaveGlow)"
          />
        </svg>
      </div>

      <div className="hero-container">
        {/* LEFT */}
        <div className="hero-left">
          <span className="hero-tag">
            <span className="hero-tag-dot" aria-hidden="true" />
            <span>AI &bull; SOFTWARE &bull; DIGITAL INNOVATION</span>
          </span>

          <h1>
            <span className="h1-line">Building Intelligent</span>
            <span className="h1-line gradient-line">Software Solutions</span>
            <span className="h1-line">for Modern</span>
            <span className="h1-line">Businesses.</span>
          </h1>

          <p>
            We design enterprise software, AI-powered products, websites and mobile
            applications that help businesses automate operations and accelerate
            digital growth.
          </p>

          <HeroButtons />
        </div>

        {/* RIGHT */}
        <div className="hero-right">
          <UpcomingEventHeroCard />
        </div>
      </div>

      {/* BOTTOM FEATURE STRIP */}
      <div className="hero-feature-strip">
        <div className="hero-feature-grid">
          {HERO_FEATURES.map(({ line1, line2, Icon, accent }) => (
            <div className="hero-feature-item" key={`${line1}-${line2}`}>
              <span className={`hero-feature-ico ${accent}`}>
                <Icon />
              </span>
              <span className="hero-feature-label">
                {line1}
                <br />
                {line2}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
