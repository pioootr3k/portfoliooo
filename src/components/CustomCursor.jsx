import { useEffect, useRef } from 'react';

export default function CustomCursor() {
    const dotRef = useRef(null);
    const outlineRef = useRef(null);

    useEffect(() => {
        const dot = dotRef.current;
        const outline = outlineRef.current;

        if (!dot || !outline) return;

        const moveCursor = (e) => {
            const posX = e.clientX;
            const posY = e.clientY;

            dot.style.left = `${posX}px`;
            dot.style.top = `${posY}px`;

            outline.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 500, fill: "forwards" });
        };

        const handleMouseEnter = () => {
            outline.style.width = '60px';
            outline.style.height = '60px';
            outline.style.backgroundColor = 'rgba(168, 85, 247, 0.1)';
        };

        const handleMouseLeave = () => {
            outline.style.width = '40px';
            outline.style.height = '40px';
            outline.style.backgroundColor = 'transparent';
        };

        window.addEventListener('mousemove', moveCursor);

        // Attach hover listeners to specific elements using event delegation or just global check
        // Since React re-renders, adding listeners to individual elements is tricky. 
        // Global delegation is better.

        const handleMouseOver = (e) => {
            if (e.target.closest('a, button, .group, .cursor-pointer')) {
                handleMouseEnter();
            } else {
                handleMouseLeave();
            }
        };

        window.addEventListener('mouseover', handleMouseOver);

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            window.removeEventListener('mouseover', handleMouseOver);
        };
    }, []);

    return (
        <>
            <div ref={dotRef} className="cursor-dot md:block hidden"></div>
            <div ref={outlineRef} className="cursor-outline md:block hidden"></div>
        </>
    );
}
