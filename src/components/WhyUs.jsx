import SectionHeading from "./SectionHeading.jsx";
import FeatureCard from "./FeatureCard.jsx";
import { features } from "../data/content.js";
import "./WhyUs.css";

function WhyUs() {
  return (
    <section id="why" className="section section--paper">
      <div className="container">
        <SectionHeading center title="Why learners choose tech div" text="Everything is designed around one outcome: you can do the work, and you can show it." />
        <div className="why__grid">
          {features.map((f) => <FeatureCard key={f.title} {...f} />)}
        </div>
      </div>
    </section>
  );
}
export default WhyUs;
