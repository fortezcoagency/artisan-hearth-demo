import { motion } from 'framer-motion';
import { useToast } from './Toast';

const Header = ({ cartCount, onCartToggle }) => {
    const { addToast } = useToast();

    const handleCartClick = () => {
        onCartToggle();
        if (cartCount === 0) {
            addToast('Your cart is empty! Add some delicious pastries first.', 'error');
        }
    };

    const scrollToSection = (e, id) => {
        e.preventDefault();
        const element = id === 'root' ? document.getElementById('root') : document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <header className="sticky top-0 z-40 glass border-b border-white border-opacity-40">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-3 cursor-pointer"
                    onClick={(e) => scrollToSection(e, 'root')}
                >
                    <div className="w-12 h-12 bg-warm-brown rounded-full flex items-center justify-center clay-card">
                        <span className="text-2xl">🥖</span>
                    </div>
                    <h1 className="text-3xl font-display font-bold text-warm-brown">
                        The Artisan Hearth
                    </h1>
                </motion.div>

                <nav className="flex items-center gap-8">
                    <a href="#menu" onClick={(e) => scrollToSection(e, 'menu')} className="text-warm-brown font-medium hover:text-soft-orange transition-colors">
                        Menu
                    </a>
                    <a href="#about" onClick={(e) => scrollToSection(e, 'about')} className="text-warm-brown font-medium hover:text-soft-orange transition-colors">
                        About
                    </a>
                    <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="text-warm-brown font-medium hover:text-soft-orange transition-colors">
                        Contact
                    </a>
                    <button
                        onClick={handleCartClick}
                        className="relative clay-button bg-clay-100 text-warm-brown px-6 py-2 rounded-full font-semibold transition-transform hover:scale-105 active:scale-95 shadow-md flex items-center gap-2"
                    >
                        <span>🛒</span>
                        <span>Cart</span>
                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-2 w-6 h-6 bg-soft-orange text-white rounded-full text-xs flex items-center justify-center font-bold shadow-md">
                                {cartCount}
                            </span>
                        )}
                    </button>
                </nav>
            </div>
        </header>
    );
};

export default Header;
