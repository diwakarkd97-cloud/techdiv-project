import SectionHeading from "./SectionHeading.jsx";
import ContactForm from "./ContactForm.jsx";
import { contactInfo } from "../data/content.js";
import "./Contact.css";

function Contact() {
  return (
    <section id="contact" className="section section--paper">
      <div className="container contact__grid">
        <div>
          <SectionHeading title="Talk to a course advisor" text="Tell us your goals and we will recommend the right course and batch. No pressure, no sales scripts." />
          <dl className="contact__info">
            {contactInfo.map((i) => (
              <div key={i.label}><dt>{i.label}</dt><dd>{i.value}</dd></div>
            ))}
          </dl>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
export default Contact;
