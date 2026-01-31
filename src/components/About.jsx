import { usePortfolio } from '../context/PortfolioContext';
import { motion } from 'framer-motion';

export default function About() {
    const { t } = usePortfolio();

    return (
        <section id="about" className="py-24 bg-white dark:bg-black relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-20 left-10 w-64 h-64 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none"></div>
            <div className="absolute bottom-20 right-10 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center relative z-10">

                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="flex items-center gap-2 mb-4">
                        <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider">
                            About Me
                        </span>
                    </div>

                    <h2 className="text-4xl md:text-5xl font-black mb-8 dark:text-white leading-tight">
                        {t('about_title')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-500">.</span>
                    </h2>

                    <div className="space-y-6 text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
                        <p className="border-l-4 border-emerald-500 pl-4 italic bg-emerald-50 dark:bg-zinc-900/50 py-2 pr-2 rounded-r-lg">
                            {t('about_p1')}
                        </p>
                        <p>
                            {t('about_p2')}
                        </p>
                    </div>
                </motion.div>

                {/* Profile Image - Reverted Style */}
                <motion.div
                    className="relative group"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="absolute -inset-2 bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-400 rounded-2xl blur opacity-40 group-hover:opacity-75 transition-opacity duration-500"></div>
                    <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl bg-zinc-800">
                        <img
                            src="/profile.png"
                            alt="Piotr"
                            className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-700"
                            onError={(e) => {
                                e.target.src = 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=800&auto=format&fit=crop';
                            }}
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
