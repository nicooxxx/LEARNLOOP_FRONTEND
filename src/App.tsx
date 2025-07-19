import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import PageLogin from './pages/PageLogin';
import PageRegister from './pages/PageRegister';
import PageHome from './pages/PageHome';
import PageDashboard from './pages/PageDashboard';
import PageSettings from './pages/PageSettings';
import PageUpload from './pages/PageUpload';
import TokenTestPage from './pages/Quiz/PageTestToken';
import QuizCreationPage from "./pages/Quiz/QuizCreationPage";
import QuizPage from './pages/Quiz/QuizPage';
import QuizOverviewPage from "./pages/Quiz/QuizOverviewPage";
import QuizDetailPage from './pages/Quiz/QuizDetailPage';
import QuizEditPage from './pages/Quiz/QuizEditPage';
import QuizReviewPage from './pages/ResultPage/QuizReviewPage';
import KursListPage from './pages/Kurs/KursListPage';
import KursDetailPage from './pages/Kurs/KursDetailPage';
import KursCreationPage from './pages/Kurs/KursCreationPage';
import QuizResultPage from './pages/ResultPage/ResultePage';
import KursEditPage from './pages/Kurs/KursEditPage';
import ProfilePage from './pages/Profil/ProfilePage';
import MeineQuizzePage from './pages/Profil/MeineQuizzePage';
import MeineKursePage from "./pages/Profil/MeineKursePage";
import DraftsPage from "./pages/Profil/DraftsPage";
import RedirectToSwagger from './components/RedirectSwagger';



function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PageLogin />} />
        <Route path="/login" element={<PageLogin />} />
        <Route path="/register" element={<PageRegister />} />
        <Route path="/home" element={<PageHome />} />
        <Route path="/dashboard" element={<PageDashboard/>} />
        <Route path='/test' element={<TokenTestPage/>}/>
        <Route path="/upload" element={<PageUpload />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/profile/quizzes" element={<MeineQuizzePage />} />
        <Route path="/profile/courses" element={<MeineKursePage />} />
        <Route path="/profile/drafts" element={<DraftsPage />} />
        <Route path="/profile/settings" element={<PageSettings />} />
        <Route path="/api-docs" element={<RedirectToSwagger />}
  />
        {/* Quiz Routes */}
        <Route path="/quiz-overview" element={<QuizOverviewPage />} />
        <Route path="/quiz/:id" element={<QuizDetailPage />} />
        <Route path="/quiz-erstellen" element={<QuizCreationPage />} />
        <Route path="/quiz/:id/start" element={<QuizPage />} />
        <Route path='/test' element={<TokenTestPage/>}/>
        <Route path="/quiz/:id/result" element={<QuizResultPage />} />
        <Route path="/quiz/:id/edit" element={<QuizEditPage />} />
        <Route path="/quiz/:id/review" element={<QuizReviewPage />} />


        {/* Kurs Routes */}
        <Route path="/kurs-erstellen" element={<KursCreationPage/>} />
        <Route path="/kurse" element={<KursListPage />} />
        <Route path="/kurs/:id" element={<KursDetailPage/>} />
        <Route path="/kurs/edit/:id" element={<KursEditPage/>} />

      </Routes>
    </Router>
  );
}

export default App;