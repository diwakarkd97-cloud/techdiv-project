import "./Testimonials.css";

function TestimonialCard({ name, role, course, text }) {
  const initials = name.split(" ").map((w) => w[0]).join("");
  return (
    <figure className="t-card">
      <div className="t-card__stars" aria-label="5 out of 5 stars">★★★★★</div>
      <blockquote>{text}</blockquote>
      <figcaption>
        <span className="t-card__avatar" aria-hidden="true">{initials}</span>
        <span><strong>{name}</strong><br /><small>{role}, after {course}</small></span>
      </figcaption>
    </figure>
  );
}
export default TestimonialCard;
