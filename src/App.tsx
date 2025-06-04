import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PageLogin from './pages/PageLogin';
import PageRegister from './pages/PageRegister';
import PageHome from './pages/PageHome';
import TokenTestPage from './pages/Quiz/PageTestToken';
import QuizCreationPage from "./pages/Quiz/QuizCreationPage";
import QuizListPage from './pages/Quiz/QuizListPage';
import QuizPage from './pages/Quiz/QuizPage';
import PageDashboard from './pages/PageDashboard';
import Layout from './components/Layout';
import PageProfil from './pages/PageProfil';
import PageSettings from './pages/PageSettings';
import QuizOverviewPage from "./pages/Quiz/QuizOverviewPage";
import QuizDetailPage from './pages/Quiz/QuizDetailPage';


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
        <Route path="/quiz-overview" element={<QuizOverviewPage />} />
        <Route path="/quiz/:id" element={<QuizDetailPage />} />
        <Route path="/quiz-creator" element={<QuizCreationPage />} />
        <Route path="/quiz-list" element={<QuizListPage />} />
        <Route path="/quiz/:id" element={<QuizPage />} />
        <Route path='/test' element={<TokenTestPage/>}/>

      </Routes>
    </Router>
  );
}

export default App;