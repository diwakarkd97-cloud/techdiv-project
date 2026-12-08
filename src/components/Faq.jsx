import { useState } from "react";
import SectionHeading from "./SectionHeading.jsx";
import FaqItem from "./FaqItem.jsx";
import { faqs } from "../data/content.js";
import "./Faq.css";

function Faq() {
  const [openIndex, setOpenIndex] = useState(0); // one answer open at a time
  return (
    <section id="faq" className="section">
      <div className="container faq__wrap">
        <SectionHeading center title="Frequently asked questions" text="Can't find your answer? Send us a message below." />
        {faqs.map((f, i) => (
          <FaqItem key={f.q} id={`faq-${i}`} question={f.q} answer={f.a} open={openIndex === i} onToggle={() => setOpenIndex(openIndex === i ? -1 : i)} />
        ))}
      </div>
    </section>
  );
}
export default Faq;
