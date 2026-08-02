import { Routes, Route, Navigate } from "react-router-dom";
import LinkedInCallback from "./pages/LinkedInCallback";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Platforms from "./pages/Platforms";
import PostDetail from "./pages/PostDetail";
import AboutContact from "./pages/AboutContact";

function App() {
  return (
    <div className="app-shell">
      <Navbar />

      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/platforms" element={<Platforms />} />
        <Route path="/post/:id" element={<PostDetail />} />
        <Route path="/about" element={<AboutContact />} />
        <Route path="/auth/linkedin/callback" element={<LinkedInCallback />} />
      </Routes>
    </div>
  );
}

export default App;