import { motion, AnimatePresence } from 'framer-motion';

const CartSidebar = ({ isOpen, onClose, cartItems, onRemoveItem, onUpdateQuantity }) => {
    const total = cartItems.reduce((acc, item) => acc + item.price * (item.quantity || 1), 0);

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
                    />

                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ duration: 0.4, ease: 'circOut' }}
                        className="fixed right-0 top-0 h-full w-full max-w-md bg-cream shadow-2xl z-50 overflow-hidden flex flex-col"
                    >
                        <div className="p-6 border-b border-clay-100 flex items-center justify-between font-display">
                            <h2 className="text-3xl font-bold text-warm-brown">Your Cart</h2>
                            <button
                                onClick={onClose}
                                className="w-10 h-10 rounded-full clay-button bg-white flex items-center justify-center text-2xl"
                            >
                                ×
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-4">
                            {cartItems.length === 0 ? (
                                <div className="text-center py-20">
                                    <span className="text-6xl mb-4 block">🥐</span>
                                    <p className="text-clay-600 text-lg">Your basket is empty.</p>
                                    <button
                                        onClick={onClose}
                                        className="mt-6 clay-button bg-soft-orange text-white px-8 py-3 rounded-full font-bold"
                                    >
                                        Start Shopping
                                    </button>
                                </div>
                            ) : (
                                cartItems.map((item) => (
                                    <motion.div
                                        key={item.cartId}
                                        layout
                                        className="clay-card bg-white p-4 rounded-3xl flex gap-4"
                                    >
                                        <div className="w-20 h-20 bg-clay-50 rounded-2xl overflow-hidden flex-shrink-0 shadow-sm">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-display font-bold text-warm-brown">{item.name}</h3>
                                            <p className="text-soft-orange font-bold">${item.price.toFixed(2)}</p>
                                            <div className="flex items-center gap-3 mt-2">
                                                <button
                                                    onClick={() => onUpdateQuantity(item.cartId, -1)}
                                                    className="w-8 h-8 rounded-full clay-button bg-white flex items-center justify-center font-bold"
                                                >
                                                    -
                                                </button>
                                                <span className="font-bold text-warm-brown">{item.quantity || 1}</span>
                                                <button
                                                    onClick={() => onUpdateQuantity(item.cartId, 1)}
                                                    className="w-8 h-8 rounded-full clay-button bg-white flex items-center justify-center font-bold"
                                                >
                                                    +
                                                </button>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => onRemoveItem(item.cartId)}
                                            className="text-red-400 hover:text-red-600 transition-colors p-2"
                                        >
                                            🗑️
                                        </button>
                                    </motion.div>
                                ))
                            )}
                        </div>

                        {cartItems.length > 0 && (
                            <div className="p-6 bg-white border-t border-clay-100 space-y-4">
                                <div className="flex justify-between text-2xl font-display font-bold text-warm-brown">
                                    <span>Total</span>
                                    <span>${total.toFixed(2)}</span>
                                </div>
                                <button className="w-full clay-button bg-soft-orange text-white py-4 rounded-full text-xl font-bold shadow-soft-orange/30 shadow-lg">
                                    Checkout Now
                                </button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default CartSidebar;
