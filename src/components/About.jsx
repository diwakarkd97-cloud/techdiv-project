import SectionHeading from "./SectionHeading.jsx";
import { missionPoints } from "../data/content.js";
import "./About.css";

function About() {
  return (
    <section id="about" className="section section--paper">
      <div className="container about__grid">
        <img src="/images/about.svg" alt="Illustration of a code editor, a mentor video call and a progress chart" width="560" height="480" loading="lazy" />
        <div>
          <SectionHeading
            title="We exist to make tech careers reachable"
            text="tech div started with a simple belief: the skills behind modern software should not be locked behind expensive degrees. Our mission is to give anyone the practical skills, guidance and confidence to build a career in tech."
          />
          <ul className="about__points">
            {missionPoints.map((p) => (
              <li key={p.title}><h3>{p.title}</h3><p>{p.text}</p></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
export default About;
