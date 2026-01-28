import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import CustomCursor from './components/CustomCursor';
import CartSidebar from './components/CartSidebar';
import { ToastProvider, useToast } from './components/Toast';

const AppContent = () => {
    const [cartItems, setCartItems] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const { addToast } = useToast();

    const handleAddToCart = (product) => {
        setCartItems((prev) => {
            const existing = prev.find((item) => item.id === product.id);
            if (existing) {
                return prev.map((item) =>
                    item.id === product.id ? { ...item, quantity: (item.quantity || 1) + 1 } : item
                );
            }
            return [...prev, { ...product, quantity: 1, cartId: Date.now() }];
        });
        setIsCartOpen(true);
    };

    const handleRemoveItem = (cartId) => {
        setCartItems((prev) => prev.filter((item) => item.cartId !== cartId));
    };

    const handleUpdateQuantity = (cartId, delta) => {
        setCartItems((prev) => prev.map((item) => {
            if (item.cartId === cartId) {
                const newQty = Math.max(1, (item.quantity || 1) + delta);
                return { ...item, quantity: newQty };
            }
            return item;
        }));
    };

    const handleContactSubmit = (e) => {
        e.preventDefault();
        addToast('Message sent! We will get back to you within 24 hours.', 'success');
    };

    const cartCount = cartItems.reduce((acc, item) => acc + (item.quantity || 1), 0);

    return (
        <div className="min-h-screen bg-cream">
            <CustomCursor />
            <Header cartCount={cartCount} onCartToggle={() => setIsCartOpen(!isCartOpen)} />
            <CartSidebar
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
                cartItems={cartItems}
                onRemoveItem={handleRemoveItem}
                onUpdateQuantity={handleUpdateQuantity}
            />

            <main id="root">
                <Hero />
                <ProductGrid onAddToCart={handleAddToCart} />

                {/* About Section */}
                <section id="about" className="py-24 px-6 bg-white overflow-hidden">
                    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
                        <div className="flex-1">
                            <h2 className="text-5xl font-display font-bold text-warm-brown mb-6">Our Artisan Story</h2>
                            <p className="text-lg text-clay-700 mb-6 leading-relaxed">
                                Founded in 1992, The Artisan Hearth began as a small family-owned bakery dedicated to the craft of traditional sourdough. We believe in the power of slow fermentation, organic grains, and the warmth of a community gathered around fresh bread.
                            </p>
                            <p className="text-lg text-clay-700 leading-relaxed">
                                Every loaf we bake is a testament to our commitment to quality. We source our flour from local heritage mills and use only natural leaven, ensuring that every bite is as nutritious as it is delicious.
                            </p>
                        </div>
                        <div className="flex-1 relative">
                            <div className="blob w-full h-80 bg-clay-100 flex items-center justify-center clay-card overflow-hidden text-[120px]">
                                🥖
                            </div>
                        </div>
                    </div>
                </section>

                {/* Contact Section */}
                <section id="contact" className="py-24 px-6 bg-clay-50">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-5xl font-display font-bold text-warm-brown mb-12">Visit the Hearth</h2>
                        <div className="grid md:grid-cols-2 gap-12 text-left">
                            <div className="glass p-8 rounded-[2rem] clay-card shadow-lg hover:shadow-xl transition-shadow">
                                <h3 className="text-2xl font-bold text-warm-brown mb-4">Location</h3>
                                <p className="text-clay-700">123 Baker Street<br />Traditional Grove, CA 90210</p>
                                <p className="mt-4 text-warm-brown font-semibold">Hours:</p>
                                <p className="text-clay-700">Mon - Sat: 7am - 6pm<br />Sun: 8am - 4pm</p>
                            </div>
                            <div className="glass p-8 rounded-[2rem] clay-card shadow-lg">
                                <h3 className="text-2xl font-bold text-warm-brown mb-4">Get in Touch</h3>
                                <p className="text-clay-700 mb-6 font-medium italic">hello@artisanhearth.com</p>
                                <form onSubmit={handleContactSubmit} className="space-y-4">
                                    <button
                                        type="submit"
                                        className="clay-button bg-soft-orange text-white px-8 py-3 rounded-full font-bold w-full transition-transform active:scale-95 shadow-md"
                                    >
                                        Send Message
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="bg-warm-brown text-cream py-12">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <p className="text-lg font-display mb-2">The Artisan Hearth</p>
                    <p className="text-sm opacity-80">Baked with love, served with pride</p>
                    <div className="flex justify-center gap-6 mt-6">
                        <a href="#" className="hover:text-soft-orange transition-colors">Instagram</a>
                        <a href="#" className="hover:text-soft-orange transition-colors">Facebook</a>
                        <a href="#" className="hover:text-soft-orange transition-colors">Pinterest</a>
                    </div>
                    <p className="text-xs mt-8 opacity-60">© 2026 The Artisan Hearth. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

function App() {
    return (
        <ToastProvider>
            <AppContent />
        </ToastProvider>
    );
}

export default App;
