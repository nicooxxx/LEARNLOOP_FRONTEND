import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PageLogin from './pages/PageLogin';
import PageRegister from './pages/PageRegister';
import PageHome from './pages/PageHome';
import PageQuizCreation from "./pages/QuizCreationPage";
import PageDashboard from './pages/PageDashboard';
import Layout from './components/Layout';
import PageProfil from './pages/PageProfil';
import PageSettings from './pages/PageSettings';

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
        <Route path="/quizCreator" element={<PageQuizCreation />} />
      </Routes>
    </Router>
  );
}

export default App;