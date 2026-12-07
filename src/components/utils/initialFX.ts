import { SplitText } from "gsap-trial/SplitText";
import gsap from "gsap";
import { smoother } from "../Navbar";

export function initialFX() {
  document.body.style.overflowY = "auto";
  if (smoother) {
    smoother.paused(false);
  }
  const main = document.getElementsByTagName("main")[0];
  if (main) main.classList.add("main-active");

  const label = document.querySelectorAll(".landing-label");
  const name = document.querySelectorAll(".landing-name");
  const role = document.querySelectorAll(".landing-role");
  const cta = document.querySelectorAll(".landing-cta");
  const meta = document.querySelectorAll(".landing-meta");

  if (label.length) {
    const split = new SplitText(label, { type: "chars", linesClass: "split-line" });
    gsap.fromTo(
      split.chars,
      { opacity: 0, y: 24, filter: "blur(4px)" },
      { opacity: 1, duration: 0.65, filter: "blur(0px)", ease: "power3.out", y: 0, stagger: 0.015, delay: 0.1 }
    );
  }

  if (name.length) {
    const split = new SplitText(name, { type: "chars,lines", linesClass: "split-line" });
    gsap.fromTo(
      split.chars,
      { opacity: 0, y: 70, filter: "blur(6px)" },
      { opacity: 1, duration: 0.75, filter: "blur(0px)", ease: "power3.out", y: 0, stagger: 0.012, delay: 0.18 }
    );
  }

  if (role.length) {
    gsap.fromTo(
      role,
      { opacity: 0, y: 20 },
      { opacity: 1, duration: 0.65, ease: "power2.out", y: 0, delay: 0.35 }
    );
  }

  if (cta.length) {
    gsap.fromTo(
      cta,
      { opacity: 0, y: 16 },
      { opacity: 1, duration: 0.65, ease: "power2.out", y: 0, delay: 0.45 }
    );
  }

  if (meta.length) {
    gsap.fromTo(
      meta,
      { opacity: 0, y: 14 },
      { opacity: 1, duration: 0.65, ease: "power2.out", y: 0, delay: 0.55 }
    );
  }

  gsap.fromTo(
    [".header", ".icons-section", ".nav-fade"],
    { opacity: 0 },
    { opacity: 1, duration: 0.75, ease: "power1.inOut", delay: 0.1 }
  );
}
