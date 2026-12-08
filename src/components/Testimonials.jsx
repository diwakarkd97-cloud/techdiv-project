import SectionHeading from "./SectionHeading.jsx";
import TestimonialCard from "./TestimonialCard.jsx";
import { testimonials } from "../data/content.js";
import "./Testimonials.css";

function Testimonials() {
  return (
    <section id="reviews" className="section section--dark">
      <div className="container">
        <SectionHeading center title="Hear from our students" text="Real people, real career moves." />
        <div className="t__grid">
          {testimonials.map((t) => <TestimonialCard key={t.name} {...t} />)}
        </div>
      </div>
    </section>
  );
}
export default Testimonials;
