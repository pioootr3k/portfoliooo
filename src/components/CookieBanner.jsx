import { useEffect, useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie, X } from 'lucide-react';

export default function CookieBanner() {
    const [isVisible, setIsVisible] = useState(false);
    const { t } = usePortfolio();

    useEffect(() => {
        if (!localStorage.getItem('cookiesAccepted')) {
            const timer = setTimeout(() => setIsVisible(true), 1500);
            return () => clearTimeout(timer);
        }
    }, []);

    const accept = () => {
        localStorage.setItem('cookiesAccepted', 'true');
        setIsVisible(false);
    };

    const decline = () => {
        setIsVisible(false);
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 0, x: -50, y: 50 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    exit={{ opacity: 0, x: -50, y: 50 }}
                    transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                    className="fixed bottom-6 left-6 z-[9990] w-[340px]"
                >
                    <div className="bg-white/90 dark:bg-zinc-900/90 backdrop-blur-xl p-5 rounded-2xl border border-gray-200 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.12)]">
                        <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-2">
                                <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg text-purple-600 dark:text-purple-300">
                                    <Cookie className="w-5 h-5" />
                                </div>
                                <h3 className="font-bold text-sm dark:text-white">{t('cookie_title')}</h3>
                            </div>
                            <button
                                onClick={decline}
                                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        <p className="text-xs text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                            {t('cookie_text')}
                        </p>

                        <div className="flex gap-2">
                            <button
                                onClick={decline}
                                className="flex-1 px-4 py-2 rounded-xl text-xs font-bold bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-zinc-700 transition-colors"
                            >
                                {t('cookie_decline')}
                            </button>
                            <button
                                onClick={accept}
                                className="flex-1 px-4 py-2 rounded-xl bg-purple-600 text-white text-xs font-bold hover:bg-purple-700 transition-colors shadow-lg shadow-purple-500/20"
                            >
                                {t('cookie_accept')}
                            </button>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
