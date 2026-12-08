// Title + short intro used at the top of every section.
function SectionHeading({ title, text, center = false }) {
  return (
    <div className={center ? "section-heading section-heading--center" : "section-heading"}>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}
export default SectionHeading;
