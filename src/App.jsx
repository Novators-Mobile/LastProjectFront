import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Home from './pages/Home'
import CreateProject from './pages/CreateProject'
// import Profile from './pages/Profile'
// import About from './pages/About'

function App() {
  return (
    <Routes>
      {/* Страница авторизации */}
      <Route path="/login" element={<Login />} />

      {/* Основные страницы */}
      <Route path="/" element={<Home />} />
      <Route path="/create-project" element={<CreateProject />} />
      {/* <Route path="/about" element={<About />} /> */}

      {/* Редирект на логин, если путь не найден */}
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  )
}

export default App