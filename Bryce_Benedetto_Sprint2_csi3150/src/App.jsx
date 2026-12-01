/**
 * COMPONENT: App.jsx (Main Parent Component)
 * ------------------------------------------
 * This is the main component of the app.
 * It stores the `selectedCourses` state (the courses the user has added).
 * It passes data and functions down to child components.
 */
import { useState } from "react";
import { COURSES } from "./data/courses";
import CourseList from "./components/CourseList";
import ScheduleSummary from "./components/ScheduleSummary";

function App() {
  const [selectedCourses, setSelectedCourses] = useState([]);

  // Adds a course to selectedCourses if it is not already in the list
  function handleAddCourse(course) {
    setSelectedCourses((currentCourses) => {
      // .some() checks if at least one course in selectedCourses already has the same id (returns true or false)
      const alreadyAdded = currentCourses.some((item) => item.id === course.id);
      if (alreadyAdded) {
        return currentCourses;
      } else {
        return [...currentCourses, course];
      }
    });
  }

  function handleRemoveCourse(courseId) {
    setSelectedCourses((selectedCourses) =>
      selectedCourses.filter((item) => item.id != courseId),
    );
  }

  return (
    <main>
      <h1>OU CSE Semester Course Planner</h1>
      <p>Selected Courses: {selectedCourses.length}</p>

      <CourseList courses={COURSES} onAddCourse={handleAddCourse} />

      <hr />
      {/* TICKET 2: Render your ScheduleSummary component below this line */}
      <ScheduleSummary
        selectedCourses={selectedCourses}
        onRemoveCourse={handleRemoveCourse}
      />
    </main>
  );
}

export default App;
