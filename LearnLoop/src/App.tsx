import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import PageLogin from './pages/PageLogin'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PageLogin />} />
        <Route path="/login" element={<PageLogin />} />
      </Routes>
    </Router>
  )
}

export default App
