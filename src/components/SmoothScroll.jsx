import { useEffect, useRef } from 'react';
import Lenis from 'lenis';

export default function SmoothScroll({ children }) {
    const lenisRef = useRef(null);

    useEffect(() => {
        // Initialize Lenis with premium settings
        const lenis = new Lenis({
            duration: 1.2, // The duration of the scroll animation (higher = smoother but slower feel)
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Exponential easing function
            direction: 'vertical',
            gestureDirection: 'vertical',
            smooth: true,
            mouseMultiplier: 1, // Sensitivity
            smoothTouch: false, // Keep touch native for better mobile feel
            touchMultiplier: 2,
        });

        lenisRef.current = lenis;

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        // Stop Lenis on unmount
        return () => {
            lenis.destroy();
        };
    }, []);

    return (
        <div className="w-full">
            {children}
        </div>
    );
}
