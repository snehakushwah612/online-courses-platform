import courses from '../data/courses';
import CourseCard from './CourseCard';
import './CourseList.css'; // For styling

const CourseList = () => {
  return (
    <div className="course-list">
      <h1>Available Courses</h1>
      <div className="courses-grid">
        {courses.map(course => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
};

export default CourseList;