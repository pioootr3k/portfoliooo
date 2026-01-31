import { useRef } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Templates() {
    const containerRef = useRef(null);
    const { t } = usePortfolio();

    const scroll = (direction) => {
        if (containerRef.current) {
            const scrollAmount = containerRef.current.clientWidth / 2;
            containerRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    return (
        <section id="templates" className="py-24 bg-gray-50/50 dark:bg-zinc-900/30">
            <div className="max-w-7xl mx-auto px-6">
                {/* Header + Arrows */}
                <motion.div
                    className="flex items-end justify-between mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 dark:text-white">{t('templates_title')}</h2>
                        <p className="text-gray-600 dark:text-gray-400 max-w-2xl">{t('templates_subtitle')}</p>
                    </div>
                    {/* Navigation Arrows */}
                    <div className="hidden md:flex gap-4">
                        <button onClick={() => scroll('left')} className="p-3 rounded-full border border-gray-200 dark:border-zinc-700 hover:bg-white dark:hover:bg-zinc-800 transition-colors disabled:opacity-50">
                            <ChevronLeft className="w-6 h-6 dark:text-white" />
                        </button>
                        <button onClick={() => scroll('right')} className="p-3 rounded-full border border-gray-200 dark:border-zinc-700 hover:bg-white dark:hover:bg-zinc-800 transition-colors disabled:opacity-50">
                            <ChevronRight className="w-6 h-6 dark:text-white" />
                        </button>
                    </div>
                </motion.div>

                {/* Carousel Container */}
                <div className="relative">
                    <div ref={containerRef} className="flex gap-8 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-8">

                        {/* Template 1: Minimalist */}
                        <motion.div
                            className="min-w-[85%] md:min-w-[calc(50%-1rem)] lg:min-w-[calc(33.333%-1.33rem)] snap-start group cursor-pointer"
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                        >
                            <div className="h-80 bg-white dark:bg-black border border-gray-200 dark:border-zinc-800 rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-500 relative">
                                <div className="p-8 flex flex-col h-full items-center justify-center text-center opacity-80 group-hover:opacity-100 transition-opacity">
                                    <div className="w-24 h-1 bg-black dark:bg-white mb-6"></div>
                                    <h4 className="text-2xl font-serif mb-2 dark:text-white">Minimalist</h4>
                                    <p className="text-xs uppercase tracking-widest text-gray-500">Pure & Type</p>
                                    <div className="mt-8 px-6 py-2 border border-black dark:border-white text-xs font-bold uppercase hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors">Demo</div>
                                </div>
                                <div className="absolute inset-0 border-4 border-transparent group-hover:border-black dark:group-hover:border-white transition-colors pointer-events-none rounded-xl"></div>
                            </div>
                            <h4 className="mt-4 font-bold text-lg dark:text-white text-center">The Mono</h4>
                        </motion.div>

                        {/* Template 2: Neon/Brutalist */}
                        <motion.div
                            className="min-w-[85%] md:min-w-[calc(50%-1rem)] lg:min-w-[calc(33.333%-1.33rem)] snap-start group cursor-pointer"
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.1 }}
                            viewport={{ once: true }}
                        >
                            <div className="h-80 bg-zinc-900 border border-lime-400 rounded-none overflow-hidden hover:shadow-[5px_5px_0px_rgba(163,230,53,1)] transition-all duration-300 relative group-hover:-translate-y-1 group-hover:-translate-x-1">
                                <div className="p-8 flex flex-col h-full items-start justify-between">
                                    <div className="bg-lime-400 text-black font-bold px-2 py-1 text-xs">V.02</div>
                                    <div>
                                        <h4 className="text-4xl font-black text-white italic">ACID</h4>
                                        <h4 className="text-4xl font-black text-transparent stroke-text" style={{ WebkitTextStroke: '1px #a3e635' }}>MODE</h4>
                                    </div>
                                    <div className="w-full text-right text-lime-400 font-mono text-xs">/// LOADING...</div>
                                </div>
                            </div>
                            <h4 className="mt-4 font-bold text-lg dark:text-white text-center">Cyber Brutalism</h4>
                        </motion.div>

                        {/* Template 3: Corporate/SaaS */}
                        <motion.div
                            className="min-w-[85%] md:min-w-[calc(50%-1rem)] lg:min-w-[calc(33.333%-1.33rem)] snap-start group cursor-pointer"
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                            viewport={{ once: true }}
                        >
                            <div className="h-80 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-500 relative">
                                <div className="absolute top-0 w-full h-4 bg-slate-200 dark:bg-slate-800 flex items-center gap-1 px-3">
                                    <div className="w-2 h-2 rounded-full bg-red-400"></div><div className="w-2 h-2 rounded-full bg-yellow-400"></div><div className="w-2 h-2 rounded-full bg-green-400"></div>
                                </div>
                                <div className="mt-8 p-6">
                                    <div className="w-12 h-12 bg-blue-600 rounded-lg mb-4 shadow-lg shadow-blue-500/30"></div>
                                    <div className="w-2/3 h-4 bg-slate-300 dark:bg-slate-700 rounded mb-2"></div>
                                    <div className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded mb-1"></div>
                                    <div className="w-5/6 h-2 bg-slate-200 dark:bg-slate-800 rounded"></div>
                                    <div className="mt-6 flex gap-2">
                                        <div className="w-20 h-8 bg-blue-600 rounded-md"></div>
                                        <div className="w-20 h-8 bg-slate-200 dark:bg-slate-800 rounded-md"></div>
                                    </div>
                                </div>
                            </div>
                            <h4 className="mt-4 font-bold text-lg dark:text-white text-center">SaaS Platform</h4>
                        </motion.div>

                        {/* Template 4: Editorial */}
                        <motion.div
                            className="min-w-[85%] md:min-w-[calc(50%-1rem)] lg:min-w-[calc(33.333%-1.33rem)] snap-start group cursor-pointer"
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.3 }}
                            viewport={{ once: true }}
                        >
                            <div className="h-80 bg-orange-50 dark:bg-zinc-900 border border-orange-200 dark:border-zinc-800 rounded-tr-[3rem] rounded-bl-[3rem] overflow-hidden hover:shadow-xl transition-all duration-500 relative">
                                <div className="p-8 flex flex-col h-full items-center justify-center text-center">
                                    <h4 className="text-3xl font-bold font-serif text-orange-800 dark:text-orange-400 italic">Warmth</h4>
                                    <div className="mt-4 w-12 h-12 rounded-full border-2 border-orange-400 border-dashed animate-spin-slow"></div>
                                </div>
                            </div>
                            <h4 className="mt-4 font-bold text-lg dark:text-white text-center">Editorial</h4>
                        </motion.div>

                    </div>
                </div>
            </div>
        </section>
    );
}
