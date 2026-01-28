import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { useToast } from './Toast';

const ProductCard = ({ product, onAddToCart }) => {
    const { addToast } = useToast();

    const handleAddToCart = () => {
        onAddToCart(product);
        addToast(`${product.name} added to cart!`, 'success');

        if (product.featured) {
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 }
            });
        }
    };

    return (
        <motion.div
            whileHover={{ y: -8 }}
            className="clay-card bg-white rounded-[2rem] p-6 overflow-hidden group shadow-lg"
        >
            <div className="relative w-full h-48 mb-4 overflow-hidden rounded-[2rem] bg-clay-100">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {product.featured && (
                    <div className="absolute top-3 right-3 clay-button bg-soft-orange text-white px-3 py-1 rounded-full text-sm font-semibold">
                        Featured
                    </div>
                )}
                {product.dietary && (
                    <div className="absolute top-3 left-3 glass px-3 py-1 rounded-full text-xs font-medium text-warm-brown">
                        {product.dietary}
                    </div>
                )}
            </div>

            <h3 className="text-xl font-display font-semibold text-warm-brown mb-2">
                {product.name}
            </h3>
            <p className="text-clay-600 text-sm mb-4">
                {product.description}
            </p>

            <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-soft-orange">
                    ${product.price.toFixed(2)}
                </span>
                <button
                    onClick={handleAddToCart}
                    className="clay-button bg-warm-brown text-cream px-6 py-2 rounded-full font-semibold hover:bg-opacity-90"
                >
                    Add to Cart
                </button>
            </div>
        </motion.div>
    );
};

export default ProductCard;
