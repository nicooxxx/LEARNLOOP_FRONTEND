import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import PageLogin from './pages/PageLogin'
import PageRegister from './pages/PageRegister'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PageLogin />} />
        <Route path="/login" element={<PageLogin />} />
        <Route path="/register" element={<PageRegister/>}/>
      </Routes>
    </Router>
  )
}

export default App
