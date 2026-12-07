import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { TbNotes } from "react-icons/tb";
import "./styles/SocialIcons.css";

const SocialIcons = () => {
  return (
    <div className="icons-section">
      <div className="social-icons" data-cursor="icons" id="social">
        <span>
          <a
            href="https://github.com/Ajit0-Dev"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
        </span>
        <span>
          <a
            href="https://www.linkedin.com/in/ajit-kolhatkar-34501635a/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn />
          </a>
        </span>
      </div>
      <a className="resume-button" href="/resume.pdf" target="_blank" rel="noreferrer">
        <span>RESUME</span>
        <span className="resume-icon">
          <TbNotes />
        </span>
      </a>
    </div>
  );
};

export default SocialIcons;
