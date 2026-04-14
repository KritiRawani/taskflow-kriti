import { Routes, Route, useLocation } from 'react-router-dom'
import Login from "./pages/Login";
import Register from "./pages/Register";
import Projects from "./pages/Projects";
import ProtectedRoute from "./routes/ProtectedRoute";
import ProjectDetail from "./pages/ProjectDetail";
import Navbar from "./components/Navbar";

function App() {
  const location = useLocation()
  const hideNavbar = location.pathname === '/' || location.pathname === '/register'
  return (
    <>
      {!hideNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/projects"
          element={
            <ProtectedRoute>
              <Projects />
            </ProtectedRoute>
          }
        />
        <Route
          path="/projects/:id"
          element={
            <ProtectedRoute>
              <ProjectDetail />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>

  );
}

export default App;