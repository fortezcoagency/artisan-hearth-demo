import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CustomCursor = () => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isPointer, setIsPointer] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const mouseMove = (e) => {
            setPosition({ x: e.clientX, y: e.clientY });
            const target = e.target;
            setIsPointer(window.getComputedStyle(target).cursor === 'pointer');
        };

        const mouseEnter = () => setIsVisible(true);
        const mouseLeave = () => setIsVisible(false);

        window.addEventListener('mousemove', mouseMove);
        window.document.body.addEventListener('mouseenter', mouseEnter);
        window.document.body.addEventListener('mouseleave', mouseLeave);

        return () => {
            window.removeEventListener('mousemove', mouseMove);
            window.document.body.removeEventListener('mouseenter', mouseEnter);
            window.document.body.removeEventListener('mouseleave', mouseLeave);
        };
    }, []);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    className="fixed pointer-events-none z-[100] transition-transform duration-200 ease-out"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0 }}
                    style={{
                        left: `${position.x}px`,
                        top: `${position.y}px`,
                        translateX: '-50%',
                        translateY: '-50%',
                    }}
                >
                    <motion.div
                        animate={{
                            scale: isPointer ? 1.5 : 1,
                            backgroundColor: isPointer ? 'rgba(217, 119, 6, 0.4)' : 'rgba(74, 55, 40, 0.1)',
                        }}
                        className="w-8 h-8 border-2 border-warm-brown rounded-full flex items-center justify-center backdrop-blur-[2px]"
                    >
                        <div className="w-1 h-1 bg-warm-brown rounded-full" />
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default CustomCursor;
