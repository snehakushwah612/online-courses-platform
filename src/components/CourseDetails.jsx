import { useParams, useNavigate, Link } from 'react-router-dom';
import courses from '../data/courses';
import './CourseDetails.css';

const CourseDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = courses.find(c => c.id === parseInt(id));

  if (!course) {
    return <div>Course not found</div>;
  }

  const handleEnroll = () => {
    navigate(`/enroll/${course.id}`);
  };

  return (
    <div className="course-details">
      <h1>{course.title}</h1>
      <p className="full-desc">{course.fullDesc}</p>
      <h2>Syllabus</h2>
      <ul>
        {course.syllabus.map((topic, index) => (
          <li key={index}>{topic}</li>
        ))}
      </ul>
      <p className="duration">Duration: {course.duration}</p>
      <Link to="/" className="back-link">Back to Courses</Link>
      <button onClick={handleEnroll} className="enroll-btn">
        Enroll Now
      </button>
    </div>
  );
};

export default CourseDetails;