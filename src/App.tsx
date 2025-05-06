import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PageLogin from './pages/PageLogin';
import PageRegister from './pages/PageRegister';
import PageHome from './pages/PageHome';
import PageQuizCreation from "./pages/QuizCreationPage";
import PageDashboard from './pages/PageDashboard';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PageLogin />} />
        <Route path="/login" element={<PageLogin />} />
        <Route path="/register" element={<PageRegister />} />
        <Route path="/home" element={<PageHome />} />
        <Route path="/quizCreator" element={<PageQuizCreation />} />
        <Route path="/dashboard" element={<PageDashboard/>} />
      </Routes>
    </Router>
  );
}

export default App;
