function ScheduleSummary({ selectedCourses, onRemoveCourse }) {
  const creditTotal = selectedCourses.reduce(
    (total, course) => total + course.credits,
    0,
  );

  if (selectedCourses.length === 0) {
    return (
      <div>
        <h2>Schedule Summary</h2>
        <p>No courses selected yet.</p>
      </div>
    );
  } else if (creditTotal > 16) {
    return (
      <div>
        <h2>Schedule Summary (Warning)</h2>
        <p>Warning: Credit overload (exceeds 16 credits).</p>
        <ul>
          {selectedCourses.map((course) => (
            <li key={course.id}>
              <span>
                {course.code} - {course.title} ({course.credits} cr)
              </span>{" "}
              <button type="button" onClick={() => onRemoveCourse(course.id)}>
                Remove
              </button>
            </li>
          ))}
        </ul>
        <p>
          Total Credits: {creditTotal} | ({selectedCourses.length} Courses)
        </p>
      </div>
    );
  } else {
    return (
      <div>
        <h2>Schedule Summary</h2>
        <div>
          <ul>
            {selectedCourses.map((course) => (
              <li key={course.id}>
                <span>
                  {course.code} - {course.title} ({course.credits} cr)
                </span>{" "}
                <button type="button" onClick={() => onRemoveCourse(course.id)}>
                  Remove
                </button>
              </li>
            ))}
          </ul>
          <p>
            Total Credits: {creditTotal} | ({selectedCourses.length} Courses)
          </p>
        </div>
      </div>
    );
  }
}

export default ScheduleSummary;
