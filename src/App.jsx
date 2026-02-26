import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CourseList from './components/CourseList';
import CourseDetails from './components/CourseDetails';
import EnrollForm from './components/EnrollForm';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <header>
          <h1>Online Courses Platform</h1>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<CourseList />} />
            <Route path="/course/:id" element={<CourseDetails />} />
            <Route path="/enroll/:id" element={<EnrollForm />} />
          </Routes>
        </main>
        <footer style={{ textAlign: 'center', padding: '16px', color: '#605e5c', fontSize: '12px', fontWeight: '400' }}>
          © 2025 Online Courses Platform. Built with React.
        </footer>
      </div>
    </Router>
  );
}

export default App;
