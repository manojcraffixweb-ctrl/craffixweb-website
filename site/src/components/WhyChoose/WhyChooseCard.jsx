import {
  LuCheck,
  LuCpu,
  LuHeadset,
  LuLock,
  LuSend,
  LuShieldCheck,
  LuSparkles,
  LuTarget,
  LuTrendingUp,
  LuUserCheck,
  LuZap,
} from "react-icons/lu";

function ClientFirstVisual() {
  return (
    <div className="why-visual why-visual-client" aria-hidden="true">
      <svg className="client-net-svg" viewBox="0 0 260 170" fill="none">
        <defs>
          <linearGradient id="clientLineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        <path className="client-conn-line" d="M130 85 L52 38" stroke="url(#clientLineGrad)" strokeWidth="1.6" />
        <path className="client-conn-line" d="M130 85 L210 38" stroke="url(#clientLineGrad)" strokeWidth="1.6" />
        <path className="client-conn-line" d="M130 85 L58 134" stroke="url(#clientLineGrad)" strokeWidth="1.6" />
        <path className="client-conn-line" d="M130 85 L206 134" stroke="url(#clientLineGrad)" strokeWidth="1.6" />
      </svg>

      <div className="client-hub-node">
        <LuUserCheck />
        <span>Your Vision</span>
      </div>

      <div className="client-sat-node sat-1">
        <LuTarget />
        <span>Goals</span>
      </div>
      <div className="client-sat-node sat-2">
        <LuTrendingUp />
        <span>Growth</span>
      </div>
      <div className="client-sat-node sat-3">
        <span>Strategy</span>
      </div>
      <div className="client-sat-node sat-4">
        <span>ROI Focus</span>
      </div>
    </div>
  );
}

function FastDeliveryVisual() {
  return (
    <div className="why-visual why-visual-timeline" aria-hidden="true">
      <div className="timeline-track">
        <div className="timeline-progress-fill" />
      </div>
      <div className="timeline-milestones">
        <div className="milestone-step done">
          <span className="milestone-dot">
            <LuCheck />
          </span>
          <span className="milestone-label">Plan</span>
        </div>
        <div className="milestone-step active">
          <span className="milestone-dot">
            <LuZap />
          </span>
          <span className="milestone-label">Sprint Build</span>
        </div>
        <div className="milestone-step">
          <span className="milestone-dot">3</span>
          <span className="milestone-label">On-Time Launch</span>
        </div>
      </div>
    </div>
  );
}

function QualitySecurityVisual() {
  return (
    <div className="why-visual why-visual-shield" aria-hidden="true">
      <div className="shield-glow-aura" />
      <div className="shield-3d-shell">
        <div className="shield-orbit-ring" />
        <div className="shield-core">
          <LuShieldCheck className="shield-main-ico" />
        </div>
      </div>
      <div className="security-badges-row">
        <span className="sec-pill">
          <LuLock />
          Encrypted
        </span>
        <span className="sec-pill">OWASP Ready</span>
        <span className="sec-pill">Scalable</span>
      </div>
    </div>
  );
}

function TransparentCommVisual() {
  return (
    <div className="why-visual why-visual-chat" aria-hidden="true">
      <div className="chat-bubble incoming">
        <span className="chat-avatar">PM</span>
        <div className="chat-msg">
          <span className="chat-meta">Sprint 02 Milestone</span>
          <p>API &amp; Dashboard ready for review</p>
        </div>
      </div>
      <div className="chat-bubble outgoing">
        <div className="chat-msg">
          <span className="chat-meta">Client Review</span>
          <p>Approved! Moving to QA staging</p>
        </div>
        <span className="chat-send-ico">
          <LuSend />
        </span>
      </div>
      <div className="chat-live-status">
        <span className="chat-status-dot" />
        <span>Weekly Demos &amp; Live Updates</span>
      </div>
    </div>
  );
}

function PostLaunchVisual() {
  return (
    <div className="why-visual why-visual-support" aria-hidden="true">
      <div className="support-dash-header">
        <span className="support-badge-live">
          <span className="support-pulse-dot" />
          24/7 Support Active
        </span>
        <span className="support-sla">SLA &lt; 15m</span>
      </div>
      <div className="support-dash-body">
        <div className="support-headset-box">
          <LuHeadset />
        </div>
        <div className="support-metrics">
          <div className="support-metric-row">
            <span>System Health</span>
            <strong>99.98%</strong>
          </div>
          <div className="support-uptime-bar">
            <span />
          </div>
        </div>
      </div>
    </div>
  );
}

function InnovativeVisual() {
  return (
    <div className="why-visual why-visual-ai" aria-hidden="true">
      <svg className="ai-net-svg" viewBox="0 0 260 150" fill="none">
        <defs>
          <linearGradient id="aiNetGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#A855F7" stopOpacity="0.75" />
          </linearGradient>
        </defs>
        <path className="ai-net-path" d="M130 75 L46 34" stroke="url(#aiNetGrad)" strokeWidth="1.6" />
        <path className="ai-net-path" d="M130 75 L214 34" stroke="url(#aiNetGrad)" strokeWidth="1.6" />
        <path className="ai-net-path" d="M130 75 L46 118" stroke="url(#aiNetGrad)" strokeWidth="1.6" />
        <path className="ai-net-path" d="M130 75 L214 118" stroke="url(#aiNetGrad)" strokeWidth="1.6" />
      </svg>

      <div className="ai-core-node">
        <LuCpu />
        <span>AI Core</span>
      </div>

      <span className="ai-orbit-tag t1">
        <LuSparkles /> Automation
      </span>
      <span className="ai-orbit-tag t2">LLM Agents</span>
      <span className="ai-orbit-tag t3">Cloud Scale</span>
      <span className="ai-orbit-tag t4">Smart UX</span>
    </div>
  );
}

const VISUAL_MAP = {
  "client-first": ClientFirstVisual,
  "fast-delivery": FastDeliveryVisual,
  "quality-security": QualitySecurityVisual,
  "transparent-comm": TransparentCommVisual,
  "post-launch": PostLaunchVisual,
  innovative: InnovativeVisual,
};

function WhyChooseCard({ item }) {
  const Icon = item.icon;
  const Visual = VISUAL_MAP[item.variant];

  return (
    <article className={`why-bento-card why-variant-${item.variant}`}>
      <div className="why-card-copy">
        <div className="why-card-meta">
          <span className="why-card-icon-box" aria-hidden="true">
            <Icon />
          </span>
          <span className="why-card-num">{item.number}</span>
        </div>
        <h3 className="why-card-title">{item.title}</h3>
        <p className="why-card-desc">{item.description}</p>
      </div>

      {Visual && <Visual />}
    </article>
  );
}

export default WhyChooseCard;
