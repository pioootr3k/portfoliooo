import { useRef } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TEMPLATES } from '../data/templates';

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
                    <div ref={containerRef} className="flex gap-8 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-8 px-1">
                        {TEMPLATES.map((template, index) => (
                            <motion.div
                                key={template.id}
                                className="min-w-[85%] md:min-w-[calc(50%-1rem)] lg:min-w-[calc(33.333%-1.33rem)] snap-start group cursor-pointer"
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <Link to={`/template/${template.id}`} className="block h-full">
                                    {/* Thumbnail Container */}
                                    {template.thumbnail}

                                    <div className="mt-4 text-center">
                                        <h4 className="font-bold text-lg dark:text-white">{template.name}</h4>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">{template.category}</p>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
