import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Loading from "./components/Loading";
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects'
import Skill from './pages/Skills'
import Service from './pages/Services'
import Certifications from './pages/Certifications'
function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loading />;
  }

  return (
    <div>
      <Navbar />
      <main className="pt-16 min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects/>} />
          <Route path="/skills" element={<Skill/>} />
          <Route path="/services" element={<Service/>} />
          <Route path="/certifications" element={<Certifications/>} />

          
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
