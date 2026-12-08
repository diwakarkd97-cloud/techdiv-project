import "./Faq.css";

function FaqItem({ id, question, answer, open, onToggle }) {
  return (
    <div className={open ? "faq-item faq-item--open" : "faq-item"}>
      <h3>
        <button id={`${id}-btn`} aria-expanded={open} aria-controls={`${id}-panel`} onClick={onToggle}>
          {question}
          <span className="faq-item__icon" aria-hidden="true" />
        </button>
      </h3>
      <div id={`${id}-panel`} role="region" aria-labelledby={`${id}-btn`} className="faq-item__panel">
        <p>{answer}</p>
      </div>
    </div>
  );
}
export default FaqItem;
