import "./styles/WhatIDo.css";

const expertise = [
  {
    title: "Agentic & RAG Systems",
    desc: "Designing multi-agent workflows and retrieval pipelines that ground LLMs in real data — reliable, observable, and built for production.",
    tags: ["LangGraph", "LangChain", "CrewAI", "pgvector", "ChromaDB", "RAG"],
  },
  {
    title: "LLM Engineering",
    desc: "Fine-tuning, prompt engineering, and evaluation infrastructure to make model behavior measurable and consistent in real-world use.",
    tags: ["QLoRA / PEFT", "Llama 3", "Groq LPU", "Evaluation", "Prompting"],
  },
  {
    title: "Product Engineering",
    desc: "End-to-end delivery from API to interface — scalable backends, clean frontends, and deployment pipelines that ship.",
    tags: ["Python", "FastAPI", "React", "PostgreSQL", "Docker", "AWS"],
  },
];

const WhatIDo = () => {
  return (
    <div className="whatIDO" id="expertise">
      <div className="what-header">
        <span className="section-label">Expertise</span>
        <h2 className="title">
          What I <span className="do-h2">do</span>
        </h2>
      </div>
      <div className="what-grid">
        {expertise.map((item, i) => (
          <div className="what-card" key={item.title}>
            <span className="what-num">0{i + 1}</span>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
            <div className="what-tags-wrap">
              {item.tags.map((t) => (
                <span className="what-tag" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WhatIDo;
