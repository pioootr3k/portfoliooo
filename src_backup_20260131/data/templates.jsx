import { Scissors, Calendar, MapPin, Phone } from 'lucide-react';

export const TEMPLATES = [
    {
        id: 1,
        name: "Salon Élegance",
        category: "Beauty & Wellness",
        thumbnail: (
            <div className="h-80 bg-[#1a1a1a] border border-[#d4af37] rounded-xl overflow-hidden relative flex flex-col items-center justify-center text-center p-8 group-hover:shadow-[0_0_30px_rgba(212,175,55,0.2)] transition-shadow duration-500">
                <div className="w-full h-full absolute inset-0 bg-[url('https://images.unsplash.com/photo-1560066984-12186d30b7ea?q=80&w=500&auto=format&fit=crop')] bg-cover bg-center opacity-20"></div>
                <div className="relative z-10 flex flex-col items-center">
                    <div className="w-16 h-16 border-2 border-[#d4af37] rounded-full flex items-center justify-center mb-6">
                        <Scissors className="w-8 h-8 text-[#d4af37]" />
                    </div>
                    <h4 className="text-3xl font-serif text-[#d4af37] mb-2 italic">Élegance</h4>
                    <p className="text-xs uppercase tracking-[0.3em] text-white/60">Hair & Spa</p>
                    <div className="mt-8 px-6 py-2 border border-[#d4af37] text-[#d4af37] text-xs font-serif italic hover:bg-[#d4af37] hover:text-black transition-colors">
                        Book Appointment
                    </div>
                </div>
            </div>
        ),
        fullView: (
            <div className="w-full min-h-full bg-[#111] text-[#f5f5f5] font-serif">
                {/* Navigation Mock */}
                <nav className="flex justify-between items-center p-6 border-b border-white/10 sticky top-0 bg-[#111]/90 backdrop-blur z-20">
                    <div className="text-2xl text-[#d4af37] italic">Élegance</div>
                    <div className="hidden md:flex gap-8 text-sm uppercase tracking-widest text-white/50">
                        <span className="hover:text-[#d4af37] cursor-pointer transition-colors">Services</span>
                        <span className="hover:text-[#d4af37] cursor-pointer transition-colors">Stylists</span>
                        <span className="hover:text-[#d4af37] cursor-pointer transition-colors">Gallery</span>
                        <span className="hover:text-[#d4af37] cursor-pointer transition-colors">Contact</span>
                    </div>
                    <button className="px-6 py-2 bg-[#d4af37] text-black font-sans uppercase text-xs font-bold tracking-wider hover:bg-white transition-colors">
                        Book Now
                    </button>
                </nav>

                {/* Hero Section */}
                <header className="relative h-[80vh] flex items-center justify-center text-center px-4">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center opacity-30 grayscale"></div>
                    <div className="relative z-10 max-w-4xl animate-fade-in-up">
                        <span className="block text-[#d4af37] text-sm md:text-lg uppercase tracking-[0.4em] mb-6">Premium Hair Studio</span>
                        <h1 className="text-6xl md:text-8xl lg:text-9xl mb-8 italic">Redefining Beauty</h1>
                        <p className="text-white/60 text-lg md:text-xl font-sans font-light leading-relaxed max-w-2xl mx-auto">
                            Experience world-class styling in an atmosphere of refined luxury. Your journey to perfection starts here.
                        </p>
                    </div>
                </header>

                {/* Services Grid */}
                <section className="py-24 px-6 max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl italic text-[#d4af37] mb-4">Our Services</h2>
                        <div className="w-24 h-px bg-white/20 mx-auto"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {[
                            { title: "Precision Cut", price: "$80+", desc: "Tailored to your facial structure and lifestyle." },
                            { title: "Color Artistry", price: "$120+", desc: "From subtle balayage to dramatic transformations." },
                            { title: "Scalp Therapy", price: "$60+", desc: "Rejuvenating treatments for healthy, shiny hair." }
                        ].map((service, i) => (
                            <div key={i} className="text-center p-12 border border-white/5 hover:border-[#d4af37]/50 transition-all duration-300 bg-white/5 hover:bg-white/10 rounded-sm group cursor-pointer">
                                <h3 className="text-3xl mb-3 text-[#d4af37] italic group-hover:scale-105 transition-transform">{service.title}</h3>
                                <div className="text-sm font-sans text-white/40 mb-6 tracking-widest">{service.price}</div>
                                <p className="font-sans text-white/70 font-light leading-relaxed">{service.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Info Footer */}
                <footer className="bg-[#0a0a0a] py-20 px-6 text-center font-sans font-light text-white/40 border-t border-white/5">
                    <div className="flex flex-col md:flex-row justify-center gap-12 md:gap-24 mb-16">
                        <div className="flex flex-col items-center gap-4">
                            <div className="p-4 rounded-full border border-white/10 text-[#d4af37]"><MapPin size={24} /></div>
                            <span>123 Fashion Ave, NY</span>
                        </div>
                        <div className="flex flex-col items-center gap-4">
                            <div className="p-4 rounded-full border border-white/10 text-[#d4af37]"><Phone size={24} /></div>
                            <span>+1 (555) 123-4567</span>
                        </div>
                        <div className="flex flex-col items-center gap-4">
                            <div className="p-4 rounded-full border border-white/10 text-[#d4af37]"><Calendar size={24} /></div>
                            <span>Mon-Sat: 10am - 8pm</span>
                        </div>
                    </div>
                    <p>&copy; 2024 Salon Élegance. All rights reserved.</p>
                </footer>
            </div>
        )
    },
    {
        id: 2,
        name: "Cyber Brutalism",
        category: "Creative Portfolio",
        thumbnail: (
            <div className="h-80 bg-zinc-900 border border-lime-400 rounded-none overflow-hidden relative flex flex-col justify-between p-8 group-hover:-translate-y-1 group-hover:-translate-x-1 group-hover:shadow-[5px_5px_0px_rgba(163,230,53,1)] transition-all duration-300">
                <div className="bg-lime-400 text-black font-bold px-2 py-1 text-xs self-start">V.02</div>
                <div>
                    <h4 className="text-4xl font-black text-white italic">ACID</h4>
                    <h4 className="text-4xl font-black text-transparent stroke-text" style={{ WebkitTextStroke: '1px #a3e635' }}>MODE</h4>
                </div>
                <div className="w-full text-right text-lime-400 font-mono text-xs">/// LOADING...</div>
            </div>
        ),
        fullView: (
            <div className="w-full min-h-full bg-black text-lime-400 font-mono p-4 md:p-12 overflow-y-auto">
                <div className="border border-lime-400 min-h-[90vh] p-8 relative">
                    <div className="absolute top-0 right-0 p-4 border-l border-b border-lime-400 text-xs">SYSTEM_READY</div>
                    <div className="mt-20">
                        <h1 className="text-6xl md:text-9xl font-black italic text-white mix-blend-difference">CYBER<br />PUNK</h1>
                    </div>
                    <p className="mt-8 max-w-xl text-lg md:text-2xl leading-tight">
                        BREAK THE RULES. <span className="bg-lime-400 text-black px-1">EMBRACE THE CHAOS.</span> DIGITAL BRUTALISM FOR THE MODERN WEB.
                    </p>
                    <div className="mt-20 grid grid-cols-2 gap-4 max-w-md">
                        <div className="h-32 border border-lime-400 flex items-center justify-center hover:bg-lime-400 hover:text-black transition-colors cursor-pointer text-xl font-bold">PROJECTS</div>
                        <div className="h-32 border border-lime-400 flex items-center justify-center hover:bg-lime-400 hover:text-black transition-colors cursor-pointer text-xl font-bold">ABOUT</div>
                        <div className="h-32 border border-lime-400 flex items-center justify-center hover:bg-lime-400 hover:text-black transition-colors cursor-pointer text-xl font-bold">CONTACT</div>
                        <div className="h-32 bg-lime-400 text-black flex items-center justify-center font-bold animate-pulse text-xl cursor-pointer">HIRE ME</div>
                    </div>
                </div>
            </div>
        )
    },
    {
        id: 3,
        name: "SaaS Platform",
        category: "Software",
        thumbnail: (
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
        ),
        fullView: (
            <div className="w-full min-h-full bg-slate-50">
                <nav className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center sticky top-0 z-10 shadow-sm">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg"></div>
                        <span className="font-bold text-slate-900 text-xl">CloudScale</span>
                    </div>
                    <div className="hidden md:flex gap-8">
                        <button className="text-slate-600 font-medium hover:text-slate-900">Features</button>
                        <button className="text-slate-600 font-medium hover:text-slate-900">Solutions</button>
                        <button className="text-slate-600 font-medium hover:text-slate-900">Pricing</button>
                    </div>
                    <div className="flex gap-4">
                        <button className="text-slate-600 font-medium hover:text-slate-900">Sign In</button>
                        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/30 transition-all">Get Started</button>
                    </div>
                </nav>
                <div className="max-w-6xl mx-auto px-6 py-20 text-center">
                    <div className="inline-block px-4 py-1.5 bg-blue-50 text-blue-700 rounded-full text-sm font-semibold mb-6">v2.0 is now live</div>
                    <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-6 tracking-tight leading-tight">Scale your workflow <br /> <span className="text-blue-600">without limits.</span></h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10">
                        The ultimate platform for growing teams. Automate, collaborate, and dominate your market with our enterprise-grade tools.
                    </p>
                    <div className="flex justify-center gap-4 mb-20">
                        <button className="bg-slate-900 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-slate-800 transition-colors shadow-xl shadow-slate-900/20">Start Free Trial</button>
                        <button className="bg-white text-slate-700 border border-slate-300 px-8 py-4 rounded-lg font-bold text-lg hover:bg-slate-50 transition-colors">View Demo</button>
                    </div>
                    <div className="mt-10 border border-slate-200 rounded-2xl shadow-2xl overflow-hidden max-w-5xl mx-auto">
                        <div className="bg-slate-50 p-4 border-b border-slate-200 flex gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-400"></div><div className="w-3 h-3 rounded-full bg-yellow-400"></div><div className="w-3 h-3 rounded-full bg-green-400"></div>
                        </div>
                        <div className="h-[500px] bg-white flex items-center justify-center text-slate-300 font-mono text-sm">
                            [ DASHBOARD PREVIEW _ ANALYTICS GRAPH _ USER DATA ]
                        </div>
                    </div>
                </div>
            </div>
        )
    },
    {
        id: 4,
        name: "Editorial",
        category: "Blog / Magazine",
        thumbnail: (
            <div className="h-80 bg-orange-50 dark:bg-zinc-900 border border-orange-200 dark:border-zinc-800 rounded-tr-[3rem] rounded-bl-[3rem] overflow-hidden hover:shadow-xl transition-all duration-500 relative group">
                <div className="p-8 flex flex-col h-full items-center justify-center text-center">
                    <h4 className="text-3xl font-bold font-serif text-orange-800 dark:text-orange-400 italic">Warmth</h4>
                    <div className="mt-4 w-12 h-12 rounded-full border-2 border-orange-400 border-dashed animate-spin-slow group-hover:scale-110 transition-transform"></div>
                    <p className="mt-6 text-sm font-serif text-orange-800/60 dark:text-orange-400/60">Issue 42</p>
                </div>
            </div>
        ),
        fullView: (
            <div className="w-full min-h-full bg-[#faefe5] text-[#4a3b32] font-serif">
                <nav className="flex justify-between items-center px-8 py-6 border-b border-[#d6c4b0] sticky top-0 bg-[#faefe5]/90 backdrop-blur z-10">
                    <div className="text-lg font-bold uppercase tracking-widest cursor-pointer">The Daily</div>
                    <div className="text-4xl font-black italic tracking-tighter cursor-pointer">WARMTH</div>
                    <div className="text-lg underline underline-offset-4 decoration-1 cursor-pointer">Subscribe</div>
                </nav>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-0 border-b border-[#d6c4b0]">
                    <div className="md:col-span-8 p-12 md:p-24 border-r border-[#d6c4b0]">
                        <span className="uppercase tracking-widest text-xs font-sans mb-6 block text-[#8c7462]">Lifestyle &bull; Oct 24</span>
                        <h1 className="text-6xl md:text-8xl font-light mb-10 leading-[0.9]">
                            Why We Need <br /> <i className="font-bold">Slow Living</i> <br /> More Than Ever
                        </h1>
                        <p className="text-2xl leading-relaxed max-w-2xl font-sans text-[#5c4a3d]">
                            In a world obsessed with speed, finding moments of stillness isn't just a luxury—it's a necessity for our survival.
                        </p>
                        <div className="mt-12 text-lg font-bold underline cursor-pointer">Read Full Story -></div>
                    </div>
                    <div className="md:col-span-4 p-8 bg-[#f0decb] flex flex-col justify-center items-center text-center border-t md:border-t-0 border-[#d6c4b0]">
                        <div className="w-full aspect-[3/4] bg-[#d6c4b0] mb-8 overflow-hidden relative shadow-lg rotate-1 transition-transform hover:rotate-0">
                            <div className="absolute inset-0 bg-neutral-400 mix-blend-multiply opacity-20"></div>
                            <div className="absolute inset-0 flex items-center justify-center text-[#4a3b32]/30 font-sans text-xs">IMG_PREVIEW</div>
                        </div>
                        <p className="text-sm italic">"Stillness is the key."</p>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
                    <div className="p-12 border-r border-b md:border-b-0 border-[#d6c4b0] hover:bg-[#f0decb] transition-colors cursor-pointer">
                        <span className="text-xs uppercase tracking-widest mb-2 block text-[#8c7462]">Culture</span>
                        <h3 className="text-2xl font-bold mb-4">The Art of Coffee</h3>
                        <p className="font-sans text-sm leading-relaxed">Exploring the ritual of brewing and why it matters.</p>
                    </div>
                    <div className="p-12 border-r border-b md:border-b-0 border-[#d6c4b0] hover:bg-[#f0decb] transition-colors cursor-pointer">
                        <span className="text-xs uppercase tracking-widest mb-2 block text-[#8c7462]">Design</span>
                        <h3 className="text-2xl font-bold mb-4">Minimalist Home</h3>
                        <p className="font-sans text-sm leading-relaxed">Less is more: A guide to decluttering your space.</p>
                    </div>
                    <div className="p-12 hover:bg-[#f0decb] transition-colors cursor-pointer">
                        <span className="text-xs uppercase tracking-widest mb-2 block text-[#8c7462]">Travel</span>
                        <h3 className="text-2xl font-bold mb-4">Hidden Kyoto</h3>
                        <p className="font-sans text-sm leading-relaxed">A visual diary of Japan's ancient capital.</p>
                    </div>
                </div>
            </div>
        )
    }
];
