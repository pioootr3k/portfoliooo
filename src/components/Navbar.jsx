import { Sun, Moon, Globe } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { useState, useEffect } from 'react';

export default function Navbar() {
    const { lang, theme, toggleLang, toggleTheme, t } = usePortfolio();
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const smoothScroll = (e, id) => {
        e.preventDefault();
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <nav className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] md:w-auto max-w-5xl transition-all duration-300`}>
            <div className="glass-nav shadow-lg md:rounded-full rounded-2xl px-6 py-3 flex items-center justify-between md:gap-12 transition-all">
                <a href="#" onClick={(e) => smoothScroll(e, 'home')} className="text-lg font-bold tracking-tight hover:opacity-80 transition-opacity whitespace-nowrap">
                    <span className="dark:text-white text-gray-900">piootr3k</span><span className="text-green-500">.dev</span>
                </a>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-6">
                    <a href="#projects" onClick={(e) => smoothScroll(e, 'projects')} className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                        {t('nav_projects')}
                    </a>
                    <a href="#templates" onClick={(e) => smoothScroll(e, 'templates')} className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                        {t('nav_templates')}
                    </a>
                    <a href="#skills" onClick={(e) => smoothScroll(e, 'skills')} className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                        {t('nav_stack')}
                    </a>
                    <a href="#about" onClick={(e) => smoothScroll(e, 'about')} className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                        {t('nav_about')}
                    </a>

                    <div className="w-px h-4 bg-gray-300 dark:bg-white/20"></div>

                    {/* Language Switcher */}
                    <button onClick={toggleLang} className="flex items-center gap-1.5 px-2 py-1 rounded-md hover:bg-gray-200 dark:hover:bg-white/10 transition-colors text-xs font-bold uppercase text-gray-700 dark:text-gray-200">
                        <Globe className="w-3 h-3" />
                        <span>{lang}</span>
                    </button>

                    <div className="w-px h-4 bg-gray-300 dark:bg-white/20"></div>

                    {/* Theme Toggle */}
                    <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-white/10 transition-colors text-gray-700 dark:text-white">
                        {theme === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                    </button>
                </div>

                {/* Mobile Controls */}
                <div className="md:hidden flex items-center gap-4">
                    <button onClick={toggleLang} className="text-xs font-bold uppercase dark:text-white">
                        {lang}
                    </button>
                    <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-white/10 dark:text-white">
                        {theme === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                    </button>
                </div>
            </div>
        </nav>
    );
}
