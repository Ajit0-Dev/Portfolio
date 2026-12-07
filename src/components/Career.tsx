import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container" id="experience">
      <div className="career-container">
        <div className="career-header">
          <span className="section-label">Experience</span>
          <h2 className="title">
            Where I've <span>worked</span>
          </h2>
        </div>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI / Full Stack AI Intern</h4>
                <h5>Real IT Solutions, Pune</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Engineered a multi-tenant RAG platform using FastAPI, React, and
              pgvector. Integrated Groq (Llama 3.1) for sub-second inference
              and built LangGraph multi-agent orchestration deployed on AWS EC2.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Generative AI Intern</h4>
                <h5>Infosys Springboard (Remote)</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Built a Text-to-Music AI composer using MusicGen and prompt
              engineering. Fine-tuned open-source LLMs with QLoRA/PEFT and
              shipped an audio classification pipeline with a React frontend.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.E. Information Technology</h4>
                <h5>I2IT Pune &middot; CGPA 8.5 / 10</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Undergraduate at I2IT Pune. Oracle Certified in Agentic AI and
              BCG X Data Science certified, focused on building production-grade
              GenAI and RAG systems.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
