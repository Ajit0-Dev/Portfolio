import { MdArrowOutward } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <span className="section-label">Contact</span>
        <div className="contact-hero">
          <h3 className="title">
            Let's build something
            <br />
            <span>worth shipping.</span>
          </h3>
          <a
            href="mailto:ajitkolhatkar8999@gmail.com"
            className="contact-cta"
            data-cursor="disable"
          >
            ajitkolhatkar8999@gmail.com <MdArrowOutward />
          </a>
        </div>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a
                href="mailto:ajitkolhatkar8999@gmail.com"
                data-cursor="disable"
              >
                ajitkolhatkar8999@gmail.com
              </a>
            </p>
            <h4>Phone</h4>
            <p>
              <a href="tel:+917517321511" data-cursor="disable">
                +91 75173 21511
              </a>
            </p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/Ajit0-Dev"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              GitHub <MdArrowOutward />
            </a>
            <a
              href="https://www.linkedin.com/in/ajit-kolhatkar-34501635a/"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box contact-box-end">
            <p className="contact-note">
              Open to AI Engineer / GenAI roles and interesting collaborations.
            </p>
            <h5>© 2026 Ajit Kolhatkar</h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
