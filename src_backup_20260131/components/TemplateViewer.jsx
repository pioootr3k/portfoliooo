import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { TEMPLATES } from '../data/templates';
import { motion } from 'framer-motion';

export default function TemplateViewer() {
    const { id } = useParams();
    const template = TEMPLATES.find(t => t.id === parseInt(id));

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!template) {
        return (
            <div className="flex items-center justify-center h-screen bg-black text-white">
                <div className="text-center">
                    <h1 className="text-4xl font-bold mb-4">Template Not Found</h1>
                    <Link to="/" className="text-blue-500 hover:underline">Return Home</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white">
            {/* Back Button Overlay */}
            <Link
                to="/"
                className="fixed top-6 left-6 z-[100] flex items-center gap-2 px-4 py-2 bg-black/80 text-white rounded-full hover:bg-black transition-colors shadow-lg backdrop-blur-sm group"
            >
                <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                <span className="text-sm font-medium">Back to Portfolio</span>
            </Link>

            {/* Template Content */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
            >
                {template.fullView}
            </motion.div>
        </div>
    );
}
