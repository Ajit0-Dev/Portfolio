import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiMoon, FiSun } from "react-icons/fi";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap-trial/ScrollSmoother";
import { useTheme } from "../context/ThemeProvider";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);
export let smoother: ScrollSmoother;

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.4,
      speed: 1.4,
      effects: true,
      autoResize: true,
      ignoreMobileResize: true,
    });

    smoother.scrollTop(0);
    smoother.paused(true);

    const links = document.querySelectorAll(".header ul a");
    links.forEach((elem) => {
      const element = elem as HTMLAnchorElement;
      element.addEventListener("click", (e) => {
        if (window.innerWidth > 1024) {
          e.preventDefault();
          const current = e.currentTarget as HTMLAnchorElement;
          const section = current.getAttribute("data-href");
          smoother.scrollTo(section, true, "top top");
        }
      });
    });
    const onResize = () => {
      ScrollSmoother.refresh(true);
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <>
      <div className="header">
        <a
          href="/#"
          className="navbar-title"
          data-cursor="disable"
          onClick={(e) => {
            if (window.innerWidth > 1024 && smoother) {
              e.preventDefault();
              smoother.scrollTo(0, true);
            }
          }}
        >
          Ajit Kolhatkar
        </a>
        <a
          href="mailto:ajitkolhatkar8999@gmail.com"
          className="navbar-connect"
          data-cursor="disable"
        >
          ajitkolhatkar8999@gmail.com
        </a>
        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
          <li className="theme-toggle-item">
            <button
              type="button"
              className="theme-toggle-btn"
              onClick={toggleTheme}
              data-cursor="disable"
              aria-label={
                theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
              }
              aria-pressed={theme === "light"}
            >
              {theme === "dark" ? <FiSun /> : <FiMoon />}
              <span>{theme === "dark" ? "LIGHT" : "DARK"}</span>
            </button>
          </li>
        </ul>
      </div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
