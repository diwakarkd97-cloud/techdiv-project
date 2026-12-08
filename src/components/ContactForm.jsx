import { useState } from "react";
import Button from "./Button.jsx";
import { courses } from "../data/content.js";
import "./Contact.css";

const empty = { name: "", email: "", phone: "", course: "", message: "" };

// Returns an object of error messages. Empty object = form is valid.
function validate(v) {
  const errors = {};
  if (v.name.trim().length < 2) errors.name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) errors.email = "Enter a valid email address, like name@example.com.";
  if (v.phone && !/^[+\d][\d\s-]{6,14}$/.test(v.phone)) errors.phone = "Enter a valid phone number, or leave it blank.";
  if (!v.course) errors.course = "Choose a course.";
  if (v.message.trim().length < 10) errors.message = "Write at least 10 characters so we can help.";
  return errors;
}

function Field({ label, error, children }) {
  return (
    <div className={error ? "field field--error" : "field"}>
      <label>{label}{children}</label>
      {error && <span className="field__error" role="alert">{error}</span>}
    </div>
  );
}

function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    setValues({ ...values, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: undefined });
    setSent(false);
  }

  function handleSubmit(e) {
    e.preventDefault(); // frontend only: no server, so we just show a success message
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length === 0) {
      setSent(true);
      setValues(empty);
    }
  }

  const props = (name) => ({ name, value: values[name], onChange: handleChange, "aria-invalid": Boolean(errors[name]) });

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <Field label="Full name" error={errors.name}><input type="text" autoComplete="name" {...props("name")} /></Field>
      <Field label="Email" error={errors.email}><input type="email" autoComplete="email" {...props("email")} /></Field>
      <Field label="Phone (optional)" error={errors.phone}><input type="tel" autoComplete="tel" {...props("phone")} /></Field>
      <Field label="Course you are interested in" error={errors.course}>
        <select {...props("course")}>
          <option value="">Select a course</option>
          {courses.map((c) => <option key={c.id} value={c.title}>{c.title}</option>)}
        </select>
      </Field>
      <Field label="Message" error={errors.message}><textarea rows="4" {...props("message")} /></Field>
      <Button type="submit" fullWidth>Send message</Button>
      {sent && <p className="contact-form__success" role="status">Message sent. Our advisor will reply within one working day.</p>}
    </form>
  );
}
export default ContactForm;
