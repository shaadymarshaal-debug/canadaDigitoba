import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import AppNavbar from './components/layout/Navbar';
import AppFooter from './components/layout/Footer';
import ScrollToTop from './components/ui/ScrollToTop';
import Home from './pages/Home';
import Immigration from './pages/Immigration';
import ContactUs from './pages/ContactUs';

function ScrollReset() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollReset />
      <AppNavbar />
      <Routes>
        <Route path="/"          element={<Home />} />
        <Route path="/immigration" element={<Immigration />} />
        <Route path="/contact-us"  element={<ContactUs />} />
        <Route path="*"          element={<Home />} />
      </Routes>
      <AppFooter />
      <ScrollToTop />
    </>
  );
}
