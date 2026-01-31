import { useEffect, useRef } from 'react';
import { usePortfolio } from '../context/PortfolioContext';

export default function InteractiveBackground() {
    const canvasRef = useRef(null);
    const { theme } = usePortfolio();

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let width, height;
        let particles = [];
        let animationFrameId;

        // Configuration
        const particleCount = window.innerWidth < 768 ? 30 : 60;
        const connectionDistance = 150;
        const mouseDistance = 200;

        // Mouse tracking
        let mouse = { x: null, y: null };

        const handleResize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            initParticles();
        };

        const handleMouseMove = (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        };

        const handleMouseLeave = () => {
            mouse.x = null;
            mouse.y = null;
        };

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 0.1; // Extremely slow base movement
                this.vy = (Math.random() - 0.5) * 0.1;
                this.size = Math.random() * 2 + 1;
                // Color depends on theme, but we can animate opacity
                this.baseAlpha = Math.random() * 0.5 + 0.1;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                // Bounce off edges
                if (this.x < 0 || this.x > width) this.vx *= -1;
                if (this.y < 0 || this.y > height) this.vy *= -1;

                // Gentle Mouse interaction (Almost negligible)
                if (mouse.x != null) {
                    let dx = mouse.x - this.x;
                    let dy = mouse.y - this.y;
                    let distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < mouseDistance) {
                        const forceDirectionX = dx / distance;
                        const forceDirectionY = dy / distance;
                        const force = (mouseDistance - distance) / mouseDistance;
                        // Very subtle attraction/push
                        const directionX = forceDirectionX * force * 0.005;
                        const directionY = forceDirectionY * force * 0.005;
                        this.vx += directionX;
                        this.vy += directionY;
                    }
                }
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);

                if (theme === 'dark') {
                    ctx.fillStyle = `rgba(168, 85, 247, ${this.baseAlpha})`; // Purple
                } else {
                    ctx.fillStyle = `rgba(59, 130, 246, ${this.baseAlpha})`; // Blue
                }
                ctx.fill();
            }
        }

        function initParticles() {
            particles = [];
            for (let i = 0; i < particleCount; i++) {
                particles.push(new Particle());
            }
        }

        function animate() {
            ctx.clearRect(0, 0, width, height);

            // Update and draw particles
            particles.forEach(p => {
                p.update();
                p.draw();
            });

            // Draw connections
            particles.forEach((a, index) => {
                for (let i = index + 1; i < particles.length; i++) {
                    const b = particles[i];
                    const dx = a.x - b.x;
                    const dy = a.y - b.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < connectionDistance) {
                        const opacity = 1 - (distance / connectionDistance);
                        ctx.beginPath();
                        ctx.strokeStyle = theme === 'dark'
                            ? `rgba(168, 85, 247, ${opacity * 0.2})`
                            : `rgba(59, 130, 246, ${opacity * 0.2})`;
                        ctx.lineWidth = 1;
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);
                        ctx.stroke();
                    }
                }
            });

            animationFrameId = requestAnimationFrame(animate);
        }

        window.addEventListener('resize', handleResize);
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseleave', handleMouseLeave);

        handleResize();
        animate();

        return () => {
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseleave', handleMouseLeave);
            cancelAnimationFrame(animationFrameId);
        };
    }, [theme]);

    // Keep the beautiful background gradients but overlay the canvas
    return (
        <div className="fixed inset-0 z-0 pointer-events-none">
            {/* Base Gradients */}
            <div className="absolute inset-0 bg-gradient-to-tr from-green-500/5 via-transparent to-emerald-500/5 dark:from-green-900/20 dark:via-black dark:to-emerald-900/20 transition-colors duration-500"></div>

            {/* Interactive Canvas */}
            <canvas ref={canvasRef} className="absolute inset-0 block w-full h-full opacity-60" />

            {/* Big Glow Orbs (moved to back) */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px] animate-pulse-glow"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] animate-pulse-glow" style={{ animationDelay: '2s' }}></div>
        </div>
    );
}
