import { usePortfolio } from '../context/PortfolioContext';
import { Mail, Github, Linkedin } from 'lucide-react';

export default function Footer() {
    const { t } = usePortfolio();

    return (
        <footer id="contact" className="bg-white dark:bg-black border-t border-gray-200 dark:border-zinc-800 py-12">
            <div className="max-w-7xl mx-auto px-6 flex flex-col items-center justify-center text-center">
                <h2 className="text-2xl font-bold mb-6 dark:text-white">{t('footer_title')}</h2>
                <p className="text-gray-600 dark:text-gray-400 max-w-lg mb-8">{t('footer_subtitle')}</p>

                <div className="flex items-center gap-6 mb-8">
                    <a href="mailto:contact@example.com" className="p-3 rounded-full bg-gray-100 dark:bg-zinc-800 hover:bg-blue-100 dark:hover:bg-blue-900/30 text-gray-700 dark:text-gray-300 hover:text-blue-600 transition-colors">
                        <Mail className="w-5 h-5" />
                    </a>
                    <a href="#" className="p-3 rounded-full bg-gray-100 dark:bg-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-700 text-gray-700 dark:text-gray-300 transition-colors">
                        <Github className="w-5 h-5" />
                    </a>
                    <a href="#" className="p-3 rounded-full bg-gray-100 dark:bg-zinc-800 hover:bg-blue-100 dark:hover:bg-blue-900/30 text-gray-700 dark:text-gray-300 hover:text-blue-600 transition-colors">
                        <Linkedin className="w-5 h-5" />
                    </a>
                </div>

                <p className="text-sm text-gray-500">{t('footer_copyright')}</p>
            </div>
        </footer>
    );
}
