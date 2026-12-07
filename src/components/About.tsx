import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <span className="section-label">About</span>
        <h2 className="about-heading title">
          Building AI systems that work
          <br /> outside the demo.
        </h2>
        <p className="para">
          I'm a final-year B.E. Information Technology student at I2IT Pune
          (CGPA 8.5/10), focused on Generative AI, LLMs, RAG pipelines, and
          agentic systems. I've shipped multi-tenant RAG platforms, LLM
          evaluation infrastructure, and domain-specific fine-tuned models
          through internships and hands-on builds. I care about reliability,
          interpretability, and getting AI into production.
        </p>
        <div className="about-stats">
          <div className="about-stat">
            <span className="about-stat-num">2</span>
            <span className="about-stat-label">AI internships</span>
          </div>
          <div className="about-stat">
            <span className="about-stat-num">6+</span>
            <span className="about-stat-label">AI systems built</span>
          </div>
          <div className="about-stat">
            <span className="about-stat-num">8.5</span>
            <span className="about-stat-label">CGPA / 10</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
