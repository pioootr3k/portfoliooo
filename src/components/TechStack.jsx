import { usePortfolio } from '../context/PortfolioContext';
import { LayoutTemplate, Zap, Palette, Figma, GitBranch, Terminal } from 'lucide-react';
import { motion } from 'framer-motion';

export default function TechStack() {
    const { t } = usePortfolio();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    const frontendTools = [
        { icon: LayoutTemplate, name: 'React' },
        { icon: Zap, name: 'Next.js' },
        { icon: Palette, name: 'Tailwind' },
    ];

    const designTools = [
        { icon: Figma, name: 'Figma' },
        { icon: GitBranch, name: 'Git' },
        { icon: Terminal, name: 'Node.js' },
    ];

    return (
        <section id="skills" className="py-24 bg-gray-50/50 dark:bg-white/5">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    className="mb-12"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 dark:text-white">{t('stack_title')}</h2>
                    <p className="text-gray-600 dark:text-gray-400 max-w-2xl">{t('stack_subtitle')}</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Frontend */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        <h3 className="text-xl font-semibold mb-6 flex items-center gap-2 dark:text-white">
                            <span className="w-2 h-2 bg-blue-500 rounded-full"></span> Frontend
                        </h3>
                        <div className="grid grid-cols-3 gap-4">
                            {frontendTools.map((tool, idx) => (
                                <motion.div
                                    key={idx}
                                    variants={itemVariants}
                                    className="group flex flex-col items-center justify-center p-4 bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 hover:border-purple-500 dark:hover:border-purple-500 hover:shadow-[0_0_20px_rgba(168,85,247,0.2)] transition-all cursor-default"
                                >
                                    <tool.icon className="w-8 h-8 mb-2 text-gray-400 group-hover:text-purple-500 transition-colors" />
                                    <span className="text-sm font-medium text-gray-600 dark:text-gray-300">{tool.name}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Tools */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        <h3 className="text-xl font-semibold mb-6 flex items-center gap-2 dark:text-white">
                            <span className="w-2 h-2 bg-pink-500 rounded-full"></span> Tools & Design
                        </h3>
                        <div className="grid grid-cols-3 gap-4">
                            {designTools.map((tool, idx) => (
                                <motion.div
                                    key={idx}
                                    variants={itemVariants}
                                    className="group flex flex-col items-center justify-center p-4 bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 hover:border-pink-500 dark:hover:border-pink-500 hover:shadow-[0_0_20px_rgba(236,72,153,0.2)] transition-all cursor-default"
                                >
                                    <tool.icon className="w-8 h-8 mb-2 text-gray-400 group-hover:text-pink-500 transition-colors" />
                                    <span className="text-sm font-medium text-gray-600 dark:text-gray-300">{tool.name}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
