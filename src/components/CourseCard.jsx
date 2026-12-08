import "./Courses.css";

function CourseCard({ course }) {
  return (
    <article className="course-card">
      <img src={course.image} alt="" width="480" height="300" loading="lazy" />
      <div className="course-card__body">
        <div className="course-card__top">
          <span className="course-card__level">{course.level}</span>
          <span className="course-card__rating" aria-label={`Rated ${course.rating} out of 5`}>★ {course.rating}</span>
        </div>
        <h3>{course.title}</h3>
        <p>{course.text}</p>
        <p className="course-card__meta">{course.duration} · {course.lessons} lessons</p>
        <div className="course-card__footer">
          <strong>${course.price}</strong>
          <a href="#contact" className="course-card__link">Enquire about this course</a>
        </div>
      </div>
    </article>
  );
}
export default CourseCard;
