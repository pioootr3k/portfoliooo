import { PortfolioProvider } from './context/PortfolioContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechStack from './components/TechStack';
import Projects from './components/Projects';
import Templates from './components/Templates';
import About from './components/About';
import Footer from './components/Footer';
import CookieBanner from './components/CookieBanner';
import CustomCursor from './components/CustomCursor';
import ChatBot from './components/ChatBot';
import InteractiveBackground from './components/InteractiveBackground';
import SmoothScroll from './components/SmoothScroll';

function AppContent() {
  return (
    <div className="antialiased transition-colors duration-300 selection:bg-purple-500 selection:text-white overflow-x-hidden min-h-screen bg-white dark:bg-black text-slate-900 dark:text-white">
      {/* Background Elements */}
      <InteractiveBackground />

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <TechStack />
        <Projects />
        <Templates />
        <About />
      </main>

      <Footer />
      <CookieBanner />
      <ChatBot />
    </div>
  );
}

export default function App() {
  return (
    <PortfolioProvider>
      <SmoothScroll>
        <AppContent />
      </SmoothScroll>
    </PortfolioProvider>
  );
}
