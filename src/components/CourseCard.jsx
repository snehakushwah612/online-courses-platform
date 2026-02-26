import { useNavigate } from 'react-router-dom';
import './CourseCard.css'; // We'll create this for styling

const CourseCard = ({ course }) => {
  const navigate = useNavigate();

  const handleViewDetails = () => {
    navigate(`/course/${course.id}`);
  };

  return (
    <div className="course-card">
      <h3>{course.title}</h3>
      <p className="short-desc">{course.shortDesc}</p>
      <p className="duration">Duration: {course.duration}</p>
      <button onClick={handleViewDetails} className="view-details-btn">
        View Details
      </button>
    </div>
  );
};

export default CourseCard;