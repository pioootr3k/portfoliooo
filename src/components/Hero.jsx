import { motion } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext';
import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Hero() {
    const { t } = usePortfolio();
    const [currentLine, setCurrentLine] = useState(0);
    const [displayedTitle, setDisplayedTitle] = useState('');
    const [showCursor, setShowCursor] = useState(true);

    // Code lines for the typing animation
    const codeLines = [
        { text: 'const developer = {', color: 'text-emerald-400' },
        { text: '  name: "Piotr",', color: 'text-gray-300', indent: true },
        { text: '  skills: ["React", "Node", "TypeScript"],', color: 'text-gray-300', indent: true },
        { text: '  passion: "Building amazing apps",', color: 'text-green-400', indent: true },
        { text: '  available: true,', color: 'text-emerald-300', indent: true },
        { text: '};', color: 'text-emerald-400' },
        { text: '', color: '' },
        { text: 'export default developer;', color: 'text-green-500' },
    ];

    // Typewriter effect for hero_title_2
    useEffect(() => {
        const fullText = t('hero_title_2');
        let currentIndex = 0;

        const typeTimer = setInterval(() => {
            if (currentIndex <= fullText.length) {
                setDisplayedTitle(fullText.slice(0, currentIndex));
                currentIndex++;
            } else {
                // Reset after a pause
                setTimeout(() => {
                    currentIndex = 0;
                    setDisplayedTitle('');
                }, 2000);
            }
        }, 150);

        return () => clearInterval(typeTimer);
    }, [t]);

    // Cursor blink effect
    useEffect(() => {
        const cursorTimer = setInterval(() => {
            setShowCursor(prev => !prev);
        }, 500);
        return () => clearInterval(cursorTimer);
    }, []);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentLine(prev => (prev + 1) % (codeLines.length + 3));
        }, 800);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden" id="home">
            <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                {/* Left: Text */}
                <div className="text-center lg:text-left z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-green-600 dark:text-green-400 font-bold tracking-wide uppercase text-xs sm:text-sm mb-4">
                            {t('hero_eyebrow')}
                        </h2>
                    </motion.div>

                    <motion.h1
                        className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-6 dark:text-white leading-[1.1]"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        viewport={{ once: true }}
                    >
                        {t('hero_title_1')} <br />
                        <span className="inline-block bg-gradient-to-r from-green-600 via-emerald-500 to-green-400 bg-clip-text text-transparent animate-gradient">
                            {displayedTitle}<span className={`${showCursor ? 'opacity-100' : 'opacity-0'} transition-opacity`}>_</span>
                        </span>
                    </motion.h1>

                    <motion.p
                        className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        {t('hero_desc')}
                    </motion.p>

                    <motion.div
                        className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        viewport={{ once: true }}
                    >
                        <a href="#projects" className="group relative px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-500 text-white font-semibold rounded-full hover:shadow-[0_0_30px_rgba(34,197,94,0.5)] transition-all flex items-center justify-center gap-2">
                            <span>{t('btn_work')}</span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </a>
                        <a href="#contact" className="px-8 py-4 border border-gray-300 dark:border-white/20 font-semibold rounded-full hover:bg-gray-100 dark:hover:bg-white/10 dark:text-white transition-colors text-center">
                            {t('btn_contact')}
                        </a>
                    </motion.div>
                </div>

                {/* Right: Code Editor Mockup */}
                <motion.div
                    className="flex justify-center items-center relative"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    viewport={{ once: true }}
                >
                    {/* Glow effect behind */}
                    <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 via-emerald-500/10 to-green-600/20 blur-3xl rounded-3xl"></div>

                    {/* Code editor window */}
                    <div className="relative w-full max-w-md lg:max-w-lg">
                        {/* Window frame */}
                        <div className="bg-zinc-900/95 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl shadow-green-500/10 overflow-hidden">
                            {/* Title bar */}
                            <div className="flex items-center gap-2 px-4 py-3 bg-zinc-800/80 border-b border-white/5">
                                <div className="flex gap-2">
                                    <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                                </div>
                                <span className="ml-4 text-xs text-gray-500 font-mono">developer.js</span>
                            </div>

                            {/* Code content */}
                            <div className="p-6 font-mono text-sm md:text-base">
                                {codeLines.map((line, index) => (
                                    <motion.div
                                        key={index}
                                        className="flex items-center min-h-[1.75rem]"
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{
                                            opacity: index <= currentLine ? 1 : 0.3,
                                            x: 0
                                        }}
                                        transition={{ duration: 0.3, delay: index * 0.1 }}
                                    >
                                        {/* Line number */}
                                        <span className="w-8 text-gray-600 text-right mr-4 select-none text-xs">
                                            {index + 1}
                                        </span>
                                        {/* Code */}
                                        <span className={line.color}>
                                            {line.text}
                                            {/* Cursor blink on current line */}
                                            {index === currentLine && currentLine < codeLines.length && (
                                                <motion.span
                                                    className="inline-block w-2 h-5 bg-green-400 ml-0.5"
                                                    animate={{ opacity: [1, 0, 1] }}
                                                    transition={{ duration: 0.8, repeat: Infinity }}
                                                />
                                            )}
                                        </span>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Status bar */}
                            <div className="flex items-center justify-between px-4 py-2 bg-zinc-800/50 border-t border-white/5 text-xs text-gray-500">
                                <span className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                                    Ready
                                </span>
                                <span>JavaScript</span>
                            </div>
                        </div>

                        {/* Floating decorations */}
                        <motion.div
                            className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg"
                            animate={{ y: [-5, 5, -5], rotate: [0, 5, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                        >
                            <span className="text-2xl">⚡</span>
                        </motion.div>

                        <motion.div
                            className="absolute -bottom-3 -left-3 w-12 h-12 bg-gradient-to-br from-emerald-400 to-green-500 rounded-xl flex items-center justify-center shadow-lg"
                            animate={{ y: [5, -5, 5], rotate: [0, -5, 0] }}
                            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                        >
                            <span className="text-xl">🚀</span>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
