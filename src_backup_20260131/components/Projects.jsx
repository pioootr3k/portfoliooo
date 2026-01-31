import { useRef } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Projects() {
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

    const projects = [
        {
            titleKey: 'proj_1_title',
            descKey: 'proj_1_desc',
            tags: [{ name: 'Next.js', color: 'purple' }, { name: 'Stripe', color: 'blue' }],
            img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
            gradient: 'from-green-600 to-emerald-400',
            hoverColor: 'text-purple-500'
        },
        {
            titleKey: 'proj_2_title',
            descKey: 'proj_2_desc',
            tags: [{ name: 'React', color: 'cyan' }, { name: 'D3.js', color: 'blue' }],
            img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
            gradient: 'from-blue-500 to-cyan-500',
            hoverColor: 'text-blue-500'
        },
        {
            titleKey: 'proj_3_title',
            descKey: 'proj_3_desc',
            tags: [{ name: 'Figma', color: 'pink' }, { name: 'DS', color: 'orange' }],
            img: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800&auto=format&fit=crop',
            gradient: 'from-pink-500 to-orange-500',
            hoverColor: 'text-pink-500'
        },
        {
            titleKey: 'Project Alpha', // Fallback for fixed text
            descKey: 'System zarządzania zasobami w chmurze.',
            tags: [{ name: 'Node.js', color: 'emerald' }],
            isComingSoon: true,
            gradient: 'from-emerald-500 to-teal-500',
            hoverColor: 'text-emerald-500'
        }
    ];

    return (
        <section id="projects" className="py-24 relative group/section">
            <div className="max-w-7xl mx-auto px-6">

                {/* Header + Arrows */}
                <motion.div
                    className="flex items-end justify-between mb-12"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 dark:text-white">{t('projects_title')}</h2>
                        <p className="text-gray-600 dark:text-gray-400 max-w-2xl">{t('projects_subtitle')}</p>
                    </div>
                    {/* Navigation Arrows */}
                    <div className="hidden md:flex gap-4">
                        <button onClick={() => scroll('left')} className="p-3 rounded-full border border-gray-200 dark:border-zinc-700 hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors disabled:opacity-50">
                            <ChevronLeft className="w-6 h-6 dark:text-white" />
                        </button>
                        <button onClick={() => scroll('right')} className="p-3 rounded-full border border-gray-200 dark:border-zinc-700 hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors disabled:opacity-50">
                            <ChevronRight className="w-6 h-6 dark:text-white" />
                        </button>
                    </div>
                </motion.div>

                {/* Carousel Container */}
                <div className="relative">
                    <div ref={containerRef} className="flex gap-8 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-8">
                        {projects.map((proj, idx) => (
                            <motion.article
                                key={idx}
                                className="min-w-[85%] md:min-w-[calc(50%-1rem)] lg:min-w-[calc(33.333%-1.33rem)] snap-start group cursor-pointer h-full relative"
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <div className={`absolute -inset-0.5 bg-gradient-to-r ${proj.gradient} rounded-2xl blur opacity-25 group-hover:opacity-100 transition duration-500`}></div>
                                <div className="relative h-full bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-zinc-800 flex flex-col">
                                    <div className="aspect-video bg-gray-100 dark:bg-zinc-800 relative overflow-hidden flex items-center justify-center">
                                        {proj.isComingSoon ? (
                                            <span className="text-gray-500 dark:text-gray-600">Coming Soon</span>
                                        ) : (
                                            <>
                                                <img src={proj.img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="" />
                                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                                                    <button className="p-2 bg-white rounded-full text-black hover:scale-110 transition-transform">
                                                        <ExternalLink className="w-5 h-5" />
                                                    </button>
                                                </div>
                                            </>
                                        )}
                                    </div>

                                    <div className="p-6 flex-1 flex flex-col">
                                        <div className="flex gap-2 mb-3">
                                            {proj.tags.map(tag => (
                                                <span key={tag.name} className={`px-2 py-1 text-xs font-medium rounded bg-${tag.color}-100 dark:bg-${tag.color}-900/30 text-${tag.color}-600 dark:text-${tag.color}-300`}>
                                                    {tag.name}
                                                </span>
                                            ))}
                                        </div>
                                        <h3 className={`text-xl font-bold mb-2 dark:text-white group-hover:${proj.hoverColor} transition-colors`}>
                                            {t(proj.titleKey)}
                                        </h3>
                                        <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                                            {t(proj.descKey)}
                                        </p>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
