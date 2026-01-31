import { useRef, useState, useEffect } from 'react';
import { usePortfolio } from '../context/PortfolioContext'; // Generic context hook
import { MessageSquare, X, Send, Calendar, FolderPlus, Sparkles, User, ChevronRight, Lightbulb, Code } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const botContent = {
    pl: {
        greeting: "Cześć! 👋 Jestem wirtualnym asystentem Jana. Chętnie opowiem Ci o jego pracy. Co Cię sprowadza?",
        options: [
            { label: "Współpraca / Projekt", value: 'project', icon: FolderPlus },
            { label: "Umów Rozmowę", value: 'call', icon: Calendar },
            { label: "Ciekawostka o Designie", value: 'tip', icon: Lightbulb },
            { label: "Tylko przeglądam", value: 'hi', icon: User }
        ],
        project_response: "To brzmi ekscytująco! 🚀 Jan specjalizuje się w tworzeniu stron, które nie tylko działają, ale też *sprzedają*. Jaki typ projektu masz na myśli?",
        call_response: "Świetna decyzja. 15 minut rozmowy może zaoszczędzić tygodnie wymiany maili. Wybierz termin poniżej:",
        call_card_title: "Darmowa Konsultacja",
        call_card_sub: "Video • 15 min",
        hi_response: "Jasne, rozejrzyj się! 👀 Portfolio jest pełne interaktywnych elementów (spróbuj najechać na sześcian u góry!). Jak będziesz mieć pytania, jestem tutaj.",
        tip_response: "Wiedziałeś? 💡 Używanie *glassmorphismu* (efektu szkła) zwiększa postrzeganą wartość produktu o 20% w badaniach UX, jeśli jest użyte z umiarem. Jan używa tego tutaj w nawigacji!",
        email_request: "Abyśmy mogli przygotować wstępną wycenę, podaj proszę swój adres e-mail. Jan odezwie się w ciągu 24h.",
        email_success: "Dzięki! 📧 Zapisałem kontakt. W międzyczasie – chcesz zobaczyć, jakich technologii używamy?",
        email_invalid: "To nie wygląda na poprawny e-mail. Spróbujmy jeszcze raz? 😉",
        stack_option: "Zobacz Stack Technologiczny",
        projects_option: "Wróć do Projektów",
        default_response: "Ciekawe! Opowiedz mi o tym więcej, albo wybierz jedną z opcji, bym mógł lepiej Ci pomóc."
    },
    en: {
        greeting: "Hi there! 👋 I'm Jan's AI Assistant. I'd love to help you navigate or discuss a new idea. What brings you here?",
        options: [
            { label: "Start a Project", value: 'project', icon: FolderPlus },
            { label: "Book a Call", value: 'call', icon: Calendar },
            { label: "Design Fact", value: 'tip', icon: Lightbulb },
            { label: "Just Browsing", value: 'hi', icon: User }
        ],
        project_response: "That sounds exciting! 🚀 Jan specializes in building digital products that both *perform* and *convert*. What kind of project do you have in mind?",
        call_response: "Great choice. A 15-min chat can save weeks of email chains. Pick a slot that works for you:",
        call_card_title: "Discovery Call",
        call_card_sub: "Video • 15 min",
        hi_response: "Sure thing, take a look around! 👀 The portfolio is full of interactive gems (try hovering over the 3D cube!). I'm here if you need anything.",
        tip_response: "Did you know? 💡 Using *glassmorphism* (the frosted glass effect) can increase perceived product value by approx 20% in UX studies, when used correctly. Jan uses it right here in the navbar!",
        email_request: "To get the ball rolling, could you drop your email address? Jan will reach out personally within 24h.",
        email_success: "Perfect! 📧 I've noted that down. In the meantime – do you want to see the tech stack we use?",
        email_invalid: "Hmm, that email doesn't look quite right. Give it another go? 😉",
        stack_option: "See Tech Stack",
        projects_option: "Browse Projects",
        default_response: "Interesting! Tell me more, or pick an option so I can guide you better."
    }
};

export default function ChatBot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [chatState, setChatState] = useState('init');
    const messagesEndRef = useRef(null);

    const { lang, t } = usePortfolio(); // Get current language (pl/en)
    const content = botContent[lang] || botContent['en']; // Fallback

    // Reset chat when language changes (optional, but cleaner)
    useEffect(() => {
        if (messages.length > 0) {
            // We could translate existing messages, but simpler is to add a system note or clearer reset
            // For now, let's just let the NEW messages be in the new language.
        }
    }, [lang]);

    const processResponse = async (text, state) => {
        setIsTyping(true);
        await new Promise(r => setTimeout(r, 1000));

        let responses = [];
        let nextState = state;
        const lowerText = text.toLowerCase();

        // Context-aware logic based on current language content
        if (state === 'init') {
            if (lowerText.includes('project') || text === content.options[0].label) {
                responses.push({ text: content.project_response, sender: 'bot' });
                nextState = 'project_details';
            }
            else if (lowerText.includes('call') || text === content.options[1].label) {
                responses.push({
                    text: content.call_response,
                    sender: 'bot',
                    type: 'element',
                    element: (
                        <a href="https://calendly.com" target="_blank" rel="noreferrer" className="flex items-center gap-3 p-3 bg-purple-50 dark:bg-purple-900/20 border border-purple-100 dark:border-purple-800 rounded-xl hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors group">
                            <div className="w-10 h-10 bg-purple-100 dark:bg-purple-800 rounded-full flex items-center justify-center text-purple-600 dark:text-purple-300 group-hover:scale-110 transition-transform">
                                <Calendar className="w-5 h-5" />
                            </div>
                            <div className="text-left">
                                <div className="text-sm font-bold text-gray-900 dark:text-white">{content.call_card_title}</div>
                                <div className="text-xs text-gray-500 dark:text-gray-400">{content.call_card_sub}</div>
                            </div>
                        </a>
                    )
                });
            }
            else if (lowerText.includes('tip') || lowerText.includes('fact') || text === content.options[2].label) {
                responses.push({ text: content.tip_response, sender: 'bot' });
                responses.push({ text: content.anything_else || "Anything else?", sender: 'bot', type: 'options', options: [content.options[0], content.options[1]] });
            }
            else if (lowerText.includes('hi') || lowerText.includes('browsing') || text === content.options[3].label) {
                responses.push({ text: content.hi_response, sender: 'bot' });
            }
            else {
                responses.push({ text: content.default_response, sender: 'bot' });
            }
        }
        else if (state === 'project_details') {
            responses.push({ text: content.email_request, sender: 'bot' });
            nextState = 'awaiting_email';
        }
        else if (state === 'awaiting_email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (emailRegex.test(text)) {
                responses.push({ text: content.email_success, sender: 'bot' });
                responses.push({
                    text: "Recommended next steps:",
                    sender: 'bot',
                    type: 'options',
                    options: [
                        { label: content.projects_option, value: "projects", icon: FolderPlus },
                        { label: content.stack_option, value: "stack", icon: Code }
                    ]
                });
                nextState = 'init';
            } else {
                responses.push({ text: content.email_invalid, sender: 'bot' });
            }
        }

        setMessages(prev => [...prev, ...responses.map(r => ({ ...r, id: Date.now() + Math.random() }))]);
        setChatState(nextState);
        setIsTyping(false);
    };

    useEffect(() => {
        if (isOpen && messages.length === 0) {
            setIsTyping(true);
            setTimeout(() => {
                setMessages([
                    {
                        id: 1,
                        text: content.greeting,
                        sender: 'bot',
                        type: 'options',
                        options: content.options
                    }
                ]);
                setIsTyping(false);
            }, 600);
        }
    }, [isOpen]);

    // If language changes and chat is open and at init state, refresh the greeting if it's the only message
    // This helps when user toggles lang immediately
    useEffect(() => {
        if (messages.length === 1 && messages[0].sender === 'bot') {
            setMessages([{
                id: Date.now(),
                text: content.greeting,
                sender: 'bot',
                type: 'options',
                options: content.options
            }]);
        }
    }, [lang]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isTyping]);

    const handleSend = (text = input) => {
        if (!text.trim()) return;
        setInput('');

        setMessages(prev => [...prev, { id: Date.now(), text, sender: 'user' }]);
        processResponse(text, chatState);
    };

    const handleOptionClick = (opt) => {
        // If the option value is a simple action key like 'project', we send the label text or the value to the processor
        // Sending the Label looks nicer in the chat history
        handleSend(opt.label);
    };

    return (
        <div className="fixed bottom-6 right-6 z-[9995] font-sans">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95, filter: 'blur(10px)' }}
                        animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, y: 20, scale: 0.95, filter: 'blur(10px)' }}
                        transition={{ type: "spring", duration: 0.5 }}
                        className="absolute bottom-20 right-0 w-[360px] sm:w-[400px] h-[600px] max-h-[80vh] flex flex-col bg-white/90 dark:bg-zinc-900/90 backdrop-blur-2xl rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:shadow-black/50 border border-white/20 dark:border-white/5 overflow-hidden ring-1 ring-black/5"
                    >
                        {/* Header */}
                        <div className="bg-gradient-to-r from-green-600 to-emerald-500 p-0.5">
                            <div className="bg-white/10 backdrop-blur-md p-4 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="relative">
                                        <div className="w-10 h-10 bg-gradient-to-tr from-green-100 to-white rounded-full flex items-center justify-center shadow-inner">
                                            <Sparkles className="w-5 h-5 text-purple-600" />
                                        </div>
                                        <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-transparent rounded-full"></span>
                                    </div>
                                    <div className="text-white">
                                        <h3 className="font-bold text-base leading-tight">AI Assistant</h3>
                                        <p className="text-[11px] opacity-80 uppercase tracking-wider font-medium">Online • {lang.toUpperCase()}</p>
                                    </div>
                                </div>
                                <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/20 rounded-full transition-colors text-white">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                        {/* Messages Area */}
                        <div className="flex-1 overflow-y-auto p-5 space-y-6 scroll-smooth">
                            {messages.map((msg) => (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    key={msg.id}
                                    className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                                >
                                    <div className={`flex items-end gap-2 max-w-[85%] ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                                        {/* Avatar */}
                                        <div className={`w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-[10px] ${msg.sender === 'user' ? 'bg-gray-200 dark:bg-zinc-700' : 'bg-gradient-to-br from-green-600 to-emerald-400 text-white'}`}>
                                            {msg.sender === 'user' ? <User className="w-3 h-3" /> : <Sparkles className="w-3 h-3" />}
                                        </div>

                                        {/* Bubble */}
                                        <div
                                            className={`p-3.5 rounded-2xl text-[14px] leading-relaxed shadow-sm
                                ${msg.sender === 'user'
                                                    ? 'bg-gradient-to-br from-green-600 to-emerald-500 text-white rounded-br-none'
                                                    : 'bg-white dark:bg-zinc-800 border border-gray-100 dark:border-zinc-700 text-gray-700 dark:text-gray-200 rounded-bl-none'
                                                }`}
                                        >
                                            {msg.text}
                                        </div>
                                    </div>

                                    {/* Extra Elements (Options) */}
                                    {msg.type === 'options' && (
                                        <div className="mt-3 ml-8 grid gap-2 w-[85%]">
                                            {msg.options.map((opt) => (
                                                <button
                                                    key={opt.value}
                                                    onClick={() => handleOptionClick(opt)}
                                                    className="flex items-center justify-between p-3 bg-white dark:bg-zinc-800 border border-gray-100 dark:border-zinc-700 hover:border-purple-300 dark:hover:border-purple-700 rounded-xl transition-all group shadow-sm hover:shadow-md text-left"
                                                >
                                                    <div className="flex items-center gap-3">
                                                        {opt.icon && <div className="p-1.5 bg-purple-50 dark:bg-purple-900/30 rounded-lg text-purple-600 dark:text-purple-300"><opt.icon className="w-4 h-4" /></div>}
                                                        <span className="text-sm font-medium text-gray-700 dark:text-gray-200">{opt.label}</span>
                                                    </div>
                                                    <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-purple-500 transition-colors" />
                                                </button>
                                            ))}
                                        </div>
                                    )}

                                    {/* Custom Elements (Links, Cards) */}
                                    {msg.type === 'element' && (
                                        <div className="mt-3 ml-8 w-[85%]">
                                            {msg.element}
                                        </div>
                                    )}
                                </motion.div>
                            ))}

                            {isTyping && (
                                <div className="flex justify-start ml-8">
                                    <div className="bg-gray-100 dark:bg-zinc-800 px-4 py-3 rounded-2xl rounded-bl-none inline-flex gap-1.5 items-center">
                                        <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                        <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                        <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
                        <div className="p-4 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-md border-t border-gray-100 dark:border-zinc-800">
                            <form
                                onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                                className="relative flex items-center"
                            >
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    placeholder={lang === 'pl' ? "Napisz wiadomość..." : "Type a message..."}
                                    className="w-full bg-gray-100 dark:bg-zinc-950 text-gray-900 dark:text-white rounded-full pl-5 pr-12 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all border border-transparent shadow-inner placeholder:text-gray-400"
                                />
                                <button
                                    type="submit"
                                    disabled={!input.trim()}
                                    className="absolute right-1.5 p-2 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-full hover:shadow-lg disabled:opacity-50 disabled:shadow-none transition-all hover:scale-105 active:scale-95"
                                >
                                    <Send className="w-4 h-4 ml-0.5" />
                                </button>
                            </form>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Floating Toggle Button */}
            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative w-16 h-16 rounded-full flex items-center justify-center shadow-[0_8px_30px_rgba(168,85,247,0.4)] transition-all bg-white dark:bg-zinc-800 overflow-hidden"
            >
                <div className="absolute inset-0 bg-gradient-to-tr from-green-600 to-emerald-500 opacity-100 group-hover:opacity-90 transition-opacity"></div>
                <AnimatePresence mode='wait'>
                    {isOpen ? (
                        <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} className="relative z-10">
                            <X className="w-7 h-7 text-white" />
                        </motion.div>
                    ) : (
                        <motion.div key="chat" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }} className="relative z-10">
                            <MessageSquare className="w-7 h-7 text-white fill-white/20" />
                            <span className="absolute top-0 right-0 -mt-1 -mr-1 flex h-3.5 w-3.5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-40"></span>
                                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-green-400 border-2 border-purple-600"></span>
                            </span>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.button>
        </div>
    );
}
