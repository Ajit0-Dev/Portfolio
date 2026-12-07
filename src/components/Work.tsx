import { useState } from "react";
import "./styles/Work.css";
import { MdArrowOutward } from "react-icons/md";
import { FaGithub } from "react-icons/fa6";

interface ProjectItem {
  name: string;
  category: string;
  outcome: string;
  tools: string[];
  image: string;
  githubUrl: string;
  liveUrl?: string;
}

const projects: ProjectItem[] = [
  {
    name: "Legal AI Assistant",
    category: "Multi-Agent System",
    outcome:
      "Multi-agent legal reasoning with retrieval over case documents, orchestrated for grounded, auditable answers.",
    tools: ["Python", "CrewAI", "LangChain", "ChromaDB", "Groq"],
    image: "/images/placeholder.webp",
    githubUrl: "https://github.com/Ajit0-Dev",
    liveUrl: "https://ai-based-legala-assistant-1.onrender.com/",
  },
  {
    name: "LLM Evaluation Platform",
    category: "AI Reliability",
    outcome:
      "Async evaluation pipeline scoring LLM outputs for quality and regression, making model behavior measurable.",
    tools: ["FastAPI", "Celery", "Redis", "SentenceTransformers"],
    image: "/images/placeholder.webp",
    githubUrl: "https://github.com/Ajit0-Dev/Evally",
    liveUrl: "http://157.66.191.31:30129/",
  },
  {
    name: "Multi-Tenant RAG Platform",
    category: "Enterprise AI",
    outcome:
      "Tenant-isolated retrieval with sub-second inference (Groq Llama 3.1) and LangGraph agent orchestration on AWS.",
    tools: ["FastAPI", "React", "pgvector", "LangGraph", "Docker", "AWS"],
    image: "/images/placeholder.webp",
    githubUrl: "https://github.com/Ajit0-Dev",
  },
  {
    name: "Text-to-Music Composer",
    category: "Generative Audio",
    outcome:
      "Prompt-to-music generation using MusicGen with an audio classification loop to validate outputs.",
    tools: ["Python", "MusicGen", "YAMNet", "Librosa", "React"],
    image: "/images/placeholder.webp",
    githubUrl: "https://github.com/Ajit0-Dev/Text_To_Music_Composer",
  },
];

const Work = () => {
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  const handleToggle = (name: string) => {
    setSelectedProject((prev) => (prev === name ? null : name));
  };

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <div className="work-header">
          <div>
            <span className="section-label">Selected work</span>
            <h2 className="title">
              Things I've <span>built</span>
            </h2>
          </div>
          <p className="work-lead">
            A selection of AI systems focused on retrieval, agents, and
            real-world reliability. Click any project to view links.
          </p>
        </div>
        <div className="work-list">
          {projects.map((project, index) => {
            const isOpen = selectedProject === project.name;
            return (
              <div
                className={`work-row ${isOpen ? "work-row--open" : ""}`}
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                data-cursor="disable"
                key={project.name}
                onClick={() => handleToggle(project.name)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleToggle(project.name);
                  }
                }}
              >
                <div className="work-index">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div className="work-thumb">
                  <img src={project.image} alt={project.name} loading="lazy" />
                </div>
                <div className="work-body">
                  <div className="work-top">
                    <p className="work-category">{project.category}</p>
                    <h3>{project.name}</h3>
                  </div>
                  <p className="work-outcome">{project.outcome}</p>
                  <div className="work-tags">
                    {project.tools.map((t) => (
                      <span className="work-tag" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>
                  {isOpen && (
                    <div
                      className="work-actions"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="work-action-btn work-action-primary"
                          data-cursor="disable"
                        >
                          Live Demo <MdArrowOutward />
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="work-action-btn work-action-ghost"
                        data-cursor="disable"
                      >
                        <FaGithub /> GitHub <MdArrowOutward />
                      </a>
                    </div>
                  )}
                </div>
                <div className="work-arrow" aria-hidden="true">
                  <MdArrowOutward />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Work;
