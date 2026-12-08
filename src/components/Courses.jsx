import { useState } from "react";
import SectionHeading from "./SectionHeading.jsx";
import CourseCard from "./CourseCard.jsx";
import { courses, courseCategories } from "../data/content.js";
import "./Courses.css";

function Courses() {
  const [category, setCategory] = useState("All");
  const visible = category === "All" ? courses : courses.filter((c) => c.category === category);

  return (
    <section id="courses" className="section">
      <div className="container">
        <SectionHeading title="Popular courses" text="Pick a path and start building. Every course ends with a project you can show to employers." />
        <div className="courses__filters" role="group" aria-label="Filter courses by category">
          {courseCategories.map((c) => (
            <button key={c} className={c === category ? "chip chip--active" : "chip"} aria-pressed={c === category} onClick={() => setCategory(c)}>{c}</button>
          ))}
        </div>
        <div className="courses__grid">
          {visible.map((course) => <CourseCard key={course.id} course={course} />)}
        </div>
      </div>
    </section>
  );
}
export default Courses;
