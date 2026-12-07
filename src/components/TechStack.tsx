import "./styles/TechStack.css";

const groups = [
  {
    label: "AI / LLM",
    items: ["LangChain", "LangGraph", "CrewAI", "RAG", "Prompt Engineering", "QLoRA / PEFT", "Llama 3", "Groq"],
  },
  {
    label: "Backend",
    items: ["Python", "FastAPI", "PostgreSQL", "pgvector", "Redis", "Celery"],
  },
  {
    label: "Frontend",
    items: ["React", "TypeScript", "Vite"],
  },
  {
    label: "Infra & Tools",
    items: ["Docker", "AWS EC2", "Git", "ChromaDB", "SentenceTransformers"],
  },
];

const TechStack = () => {
  return (
    <div className="techstack section-container" id="skills">
      <div className="techstack-header">
        <span className="section-label">Toolkit</span>
        <h2 className="title">
          Skills & <span>tools</span>
        </h2>
      </div>
      <div className="techstack-groups">
        {groups.map((g) => (
          <div className="techstack-group" key={g.label}>
            <p className="techstack-label">{g.label}</p>
            <div className="techstack-items">
              {g.items.map((item) => (
                <span className="techstack-pill" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TechStack;
