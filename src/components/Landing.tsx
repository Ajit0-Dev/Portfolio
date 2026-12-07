import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <div className="landing-section" id="landingDiv">
      <div className="landing-container">
        <div className="landing-intro">
          <p className="landing-label">AI Engineer</p>
          <h1 className="landing-name">
            Ajit
            <br />
            Kolhatkar
          </h1>
          <p className="landing-role">
            Building production RAG systems, agentic workflows,
            <br /> and reliable LLM applications.
          </p>
          <div className="landing-cta">
            <a href="#work" data-cursor="disable" className="btn-primary">
              View work
            </a>
            <a href="#contact" data-cursor="disable" className="btn-ghost">
              Get in touch
            </a>
          </div>
        </div>
        <div className="landing-meta">
          <div className="landing-meta-item">
            <span className="landing-meta-label">Focus</span>
            <span className="landing-meta-value">GenAI / RAG / Agents</span>
          </div>
          <div className="landing-meta-item">
            <span className="landing-meta-label">Based in</span>
            <span className="landing-meta-value">Pune, India</span>
          </div>
          <div className="landing-meta-item">
            <span className="landing-meta-label">Status</span>
            <span className="landing-meta-value landing-available">
              <span className="avail-dot" />
              Open to opportunities
            </span>
          </div>
        </div>
      </div>
      {children}
    </div>
  );
};

export default Landing;
