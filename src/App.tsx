import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PageLogin from './pages/PageLogin';
import PageRegister from './pages/PageRegister';
import PageHome from './pages/PageHome';
import PageDashboard from './pages/PageDashboard';
import QuizListPage from './pages/Quiz/QuizListPage';
import QuizPage from './pages/Quiz/QuizPage';
import QuizCreationPageMItUrl from './pages/Quiz/QuizCreationPageMItUrl';
import KursCreationPage from './pages/Kurs/KursCreationPage';
import KursListPage from './pages/Kurs/KursListPage';
import KursDetailPage from './pages/Kurs/KursDetailPage';
import TestKursErstellung from './pages/Kurs/TestHursCreationOhneResize'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PageLogin />} />
        <Route path="/login" element={<PageLogin />} />
        <Route path="/register" element={<PageRegister />} />
        <Route path="/home" element={<PageHome />} />
        <Route path="/dashboard" element={<PageDashboard/>} />
        {/* Quiz Routes */}
        <Route path="/quiz-creator" element={<QuizCreationPageMItUrl />} />
        <Route path="/quiz-list" element={<QuizListPage />} />
        <Route path="/quiz/:id" element={<QuizPage />} />
        {/* Kurs Routes */}
        <Route path="/kurs-creator" element={<TestKursErstellung/>} />
        <Route path="/kurs-list" element={<KursListPage/>} />
        <Route path="/kurs/:id" element={<KursDetailPage/>} />
      </Routes>
    </Router>
  );
}

export default App;
