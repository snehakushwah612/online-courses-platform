import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import courses from '../data/courses';
import './EnrollForm.css';

const EnrollForm = () => {
  const { id } = useParams();
  const course = courses.find(c => c.id === parseInt(id));

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });
  const [submitted, setSubmitted] = useState(false);

  if (!course) {
    return <div>Course not found</div>;
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would send data to backend
    console.log('Enrollment data:', { ...formData, course: course.title });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="success-message">
        <h1>Enrollment Successful!</h1>
        <p>Thank you for enrolling in {course.title}. You will receive a confirmation email shortly.</p>
        <Link to="/" className="back-link">Back to Courses</Link>
      </div>
    );
  }

  return (
    <div className="enroll-form">
      <h1>Enroll in {course.title}</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="phone">Phone:</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Course:</label>
          <input
            type="text"
            value={course.title}
            readOnly
          />
        </div>
        <button type="submit" className="submit-btn">Submit Enrollment</button>
        <Link to={`/course/${id}`} className="back-link">Back to Course Details</Link>
      </form>
    </div>
  );
};

export default EnrollForm;