import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import useReveal from './hooks/useReveal';
import SEO from './components/SEO';

export default function App() { const { pathname } = useLocation(); useReveal(pathname); return <><SEO pathname={pathname} /><Header /><main key={pathname}><Routes><Route path="/" element={<HomePage />} /><Route path="/services" element={<ServicesPage />} /><Route path="/about" element={<AboutPage />} /><Route path="/contact" element={<ContactPage />} /></Routes></main><Footer /></>; }
