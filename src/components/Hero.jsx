import Button from "./Button.jsx";
import { heroStats } from "../data/content.js";
import "./Hero.css";

// Hero visual: three nested <div> boxes that show the learning path, like nested HTML.
function NestedPath() {
  return (
    <div className="nest nest--1" role="img" aria-label="Your path: start where you are, build skills, land your first tech role">
      <span className="nest__tag">&lt;div class="you"&gt;</span>
      <p className="nest__title">You, today</p>
      <p className="nest__text">Curious, motivated, maybe a little stuck.</p>

      <div className="nest nest--2">
        <span className="nest__tag">&lt;div class="skills"&gt;</span>
        <p className="nest__title">Skills you build</p>
        <ul className="nest__chips">
          {["HTML & CSS", "React", "Python", "SQL", "Figma"].map((s) => <li key={s}>{s}</li>)}
        </ul>

        <div className="nest nest--3">
          <span className="nest__tag">&lt;div class="career"&gt;</span>
          <p className="nest__title">Your first tech role</p>
          <span className="nest__badge">Offer received</span>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        <div className="hero__copy">
          <h1>Learn tech skills that get you hired.</h1>
          <p>Live, project-based courses in web development, data and design, taught by mentors who work in the industry. Build a portfolio while you learn.</p>
          <div className="hero__actions">
            <Button href="#courses">Explore courses</Button>
            <Button href="#contact" variant="secondary">Talk to an advisor</Button>
          </div>
          <dl className="hero__stats">
            {heroStats.map((s) => (
              <div key={s.label}><dt>{s.value}</dt><dd>{s.label}</dd></div>
            ))}
          </dl>
        </div>
        <NestedPath />
      </div>
    </section>
  );
}
export default Hero;
