import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import AboutBoard from './pages/AboutBoard';
import AboutHistory from './pages/AboutHistory';
import AboutParentClub from './pages/AboutParentClub';
import AboutChildClub from './pages/AboutChildClub';
import UpcomingEvents from './pages/UpcomingEvents';
import PastEvents from './pages/PastEvents';
import Donate from './pages/Donate';
import './App.css';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <div className="app">
      <ScrollToTop />
      <Navbar />
      <main className="app__main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about/board" element={<AboutBoard />} />
          <Route path="/about/history" element={<AboutHistory />} />
          <Route path="/about/parent-club" element={<AboutParentClub />} />
          <Route path="/about/child-club" element={<AboutChildClub />} />
          <Route path="/events/upcoming" element={<UpcomingEvents />} />
          <Route path="/events/past" element={<PastEvents />} />
          <Route path="/donate" element={<Donate />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
