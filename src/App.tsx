import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PageLogin from './pages/PageLogin';
import PageRegister from './pages/PageRegister';
import PageHome from './pages/PageHome';
import PageDashboard from './pages/PageDashboard';
import Layout from './components/Layout';
import PageProfil from './pages/PageProfil';
import PageSettings from './pages/PageSettings';
import TokenTestPage from './pages/Quiz/PageTestToken';
import QuizCreationPage from "./pages/Quiz/QuizCreationPage";
import QuizPage from './pages/Quiz/QuizPage';
import QuizOverviewPage from "./pages/Quiz/QuizOverviewPage";
import QuizDetailPage from './pages/Quiz/QuizDetailPage';
import KursListPage from './pages/Kurs/KursListPage';
import KursDetailPage from './pages/Kurs/KursDetailPage';
import KursCreationPage from './pages/Kurs/KursCreationPage';



function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PageLogin />} />
        <Route path="/login" element={<PageLogin />} />
        <Route path="/register" element={<PageRegister />} />
        <Route path="/home" element={<Layout><PageHome /></Layout>} />
        <Route path="/dashboard" element={<Layout><PageDashboard /></Layout>} />
        <Route path="/profile" element={<PageProfil />} />
        <Route path="/profile/settings" element={<PageSettings />} />
        {/* Quiz Routes */}
        <Route path="/quiz-overview" element={<QuizOverviewPage />} />
        <Route path="/quiz/:id" element={<QuizDetailPage />} />
        <Route path="/quiz-creator" element={<QuizCreationPage />} />
        <Route path="/quiz/:id/start" element={<QuizPage />} />
        <Route path='/test' element={<TokenTestPage/>}/>
        {/* Kurs Routes */}
        <Route path="/kurs-creator" element={<KursCreationPage/>} />
        <Route path="/kurse" element={<KursListPage />} />
        <Route path="/kurs/:id" element={<KursDetailPage/>} />
      </Routes>
    </Router>
  );
}

export default App;