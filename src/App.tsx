import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PageLogin from './pages/PageLogin';
import PageRegister from './pages/PageRegister';
import PageHome from './pages/PageHome';
import PageQuizCreation from "./pages/Quiz/QuizCreationPage";
import PageDashboard from './pages/PageDashboard';
import TokenTestPage from './pages/Quiz/PageTestToken';
import QuizCreationPage from './pages/Quiz/QuizCreationPageMItUrl';
import QuizListPage from './pages/Quiz/QuizListPage';
import QuizPage from './pages/Quiz/QuizPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PageLogin />} />
        <Route path="/login" element={<PageLogin />} />
        <Route path="/register" element={<PageRegister />} />
        <Route path="/home" element={<PageHome />} />
        <Route path="/quizCreator" element={<PageQuizCreation />} />
        <Route path="/quiz-creator-mit-url" element={<QuizCreationPage />} />
        <Route path="/quiz-list" element={<QuizListPage />} />
        <Route path="/quiz/:id" element={<QuizPage />} />
        <Route path="/dashboard" element={<PageDashboard/>} />
        <Route path='/test' element={<TokenTestPage/>}/>
      </Routes>
    </Router>
  );
}

export default App;
