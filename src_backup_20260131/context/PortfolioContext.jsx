import { createContext, useContext, useEffect, useState } from 'react';
import { translations } from '../constants/translations';

const PortfolioContext = createContext();

export function PortfolioProvider({ children }) {
    // Language State
    const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'pl');

    // Theme State
    const [theme, setTheme] = useState(() => {
        if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            return 'dark';
        }
        return 'light';
    });

    useEffect(() => {
        localStorage.setItem('lang', lang);
        document.documentElement.lang = lang;
    }, [lang]);

    useEffect(() => {
        const root = window.document.documentElement;
        if (theme === 'dark') {
            root.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            root.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [theme]);

    const toggleLang = () => {
        setLang(prev => prev === 'pl' ? 'en' : 'pl');
    };

    const toggleTheme = () => {
        setTheme(prev => prev === 'dark' ? 'light' : 'dark');
    };

    const t = (key) => {
        return translations[lang][key] || key;
    };

    return (
        <PortfolioContext.Provider value={{ lang, theme, toggleLang, toggleTheme, t }}>
            {children}
        </PortfolioContext.Provider>
    );
}

export function usePortfolio() {
    return useContext(PortfolioContext);
}
