import { motion } from 'framer-motion';

const Hero = () => {
    const handleExplore = () => {
        const element = document.getElementById('menu');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden py-20 border-b border-clay-100">
            {/* Organic blob background */}
            <div className="absolute inset-0 -z-10">
                <div className="blob absolute top-10 left-10 w-96 h-96 bg-clay-200 opacity-30"></div>
                <div className="blob absolute bottom-20 right-20 w-80 h-80 bg-soft-orange opacity-20" style={{ animationDelay: '2s' }}></div>
                <div className="blob absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-warm-brown opacity-10" style={{ animationDelay: '4s' }}></div>
            </div>

            <div className="max-w-7xl mx-auto px-6 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-7xl font-display font-bold text-warm-brown mb-6"
                >
                    Handcrafted with Love
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-xl text-clay-700 mb-8 max-w-2xl mx-auto"
                >
                    Every loaf tells a story. Baked fresh daily with organic ingredients and timeless traditions.
                </motion.p>
                <motion.button
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    onClick={handleExplore}
                    className="clay-button bg-soft-orange text-white px-10 py-4 rounded-full text-lg font-semibold transition-transform hover:scale-105 active:scale-95"
                >
                    Explore Our Menu
                </motion.button>
            </div>
        </section>
    );
};

export default Hero;
