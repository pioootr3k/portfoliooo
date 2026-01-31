import { usePortfolio } from '../context/PortfolioContext';
import { motion } from 'framer-motion';

export default function About() {
    const { t } = usePortfolio();

    return (
        <section id="about" className="py-24 bg-gray-50/50 dark:bg-zinc-900/30">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-3xl font-bold mb-6 dark:text-white">{t('about_title')}</h2>
                    <div className="space-y-4 text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
                        <p>{t('about_p1')}</p>
                        <p>{t('about_p2')}</p>
                    </div>
                </motion.div>

                <motion.div
                    className="relative group"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="absolute -inset-2 bg-gradient-to-r from-green-600 via-emerald-500 to-green-400 rounded-2xl blur opacity-40 group-hover:opacity-75 transition-opacity duration-500"></div>
                    <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl bg-zinc-800">
                        {/* Using a placeholder or local image */}
                        <img src="/profile.png" alt="Jan Kowalski" className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-700" onError={(e) => {
                            e.target.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop'; // Fallback
                        }} />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
