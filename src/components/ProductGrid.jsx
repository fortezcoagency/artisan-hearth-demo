import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from './ProductCard';

const PRODUCTS = [
    { id: 1, name: 'Sourdough Loaf', image: '/images/sourdough_loaf.png', price: 8.50, description: 'Traditional tangy flavor with a perfect crust', featured: true, dietary: 'Organic' },
    { id: 2, name: 'Croissant', image: '/images/croissant.png', price: 4.25, description: 'Buttery, flaky French pastry', dietary: 'Vegetarian' },
    { id: 3, name: 'Cinnamon Bun', image: '/images/cinnamon_bun.png', price: 5.00, description: 'Warm, gooey, and generously spiced', dietary: null },
    { id: 4, name: 'Whole Wheat Bread', image: '/images/whole_wheat_bread.png', price: 7.00, description: 'Hearty and nutritious daily staple', dietary: 'Vegan' },
    { id: 5, name: 'Blueberry Muffin', image: '/images/blueberry_muffin.png', price: 3.75, description: 'Bursting with fresh blueberries', dietary: 'Vegetarian' },
    { id: 6, name: 'Baguette', image: '/images/baguette.png', price: 6.00, description: 'Crispy crust, soft interior perfection', featured: true, dietary: 'Vegan' },
    { id: 7, name: 'Chocolate Chip Cookie', image: '/images/chocolate_chip_cookie.png', price: 2.50, description: 'Chewy center, crispy edges', dietary: null },
    { id: 8, name: 'Pretzel', image: '/images/pretzel.jpg', price: 4.00, description: 'Salted and twisted to golden perfection', dietary: 'Vegan' },
    { id: 9, name: 'Berry Pie', image: '/images/berry_pie.jpg', price: 12.00, description: 'Fresh mixed berries in a flaky lattice crust', featured: true, dietary: 'Vegetarian' },
];

const FILTER_OPTIONS = ['All', 'Vegan', 'Vegetarian', 'Organic'];
const SORT_OPTIONS = ['Featured', 'Price: Low to High', 'Price: High to Low', 'Name'];

const ProductGrid = ({ onAddToCart }) => {
    const [filter, setFilter] = useState('All');
    const [sort, setSort] = useState('Featured');
    const [searchTerm, setSearchTerm] = useState('');

    const filteredProducts = PRODUCTS.filter((product) => {
        const matchesFilter = filter === 'All' || product.dietary === filter;
        const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    const sortedProducts = [...filteredProducts].sort((a, b) => {
        switch (sort) {
            case 'Featured':
                return b.featured - a.featured;
            case 'Price: Low to High':
                return a.price - b.price;
            case 'Price: High to Low':
                return b.price - a.price;
            case 'Name':
                return a.name.localeCompare(b.name);
            default:
                return 0;
        }
    });

    return (
        <section id="menu" className="py-20 px-6">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-5xl font-display font-bold text-warm-brown text-center mb-12">
                    Our Artisan Selection
                </h2>

                <div className="glass rounded-[2rem] p-6 mb-12">
                    <div className="grid md:grid-cols-3 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-warm-brown mb-2">Search</label>
                            <input
                                type="text"
                                placeholder="Find your favorite..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full px-4 py-3 rounded-full clay-button bg-white text-warm-brown focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-warm-brown mb-2">Dietary Type</label>
                            <select
                                value={filter}
                                onChange={(e) => setFilter(e.target.value)}
                                className="w-full px-4 py-3 rounded-full clay-button bg-white text-warm-brown focus:outline-none"
                            >
                                {FILTER_OPTIONS.map((option) => (
                                    <option key={option} value={option}>
                                        {option}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-warm-brown mb-2">Sort By</label>
                            <select
                                value={sort}
                                onChange={(e) => setSort(e.target.value)}
                                className="w-full px-4 py-3 rounded-full clay-button bg-white text-warm-brown focus:outline-none"
                            >
                                {SORT_OPTIONS.map((option) => (
                                    <option key={option} value={option}>
                                        {option}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <AnimatePresence mode="popLayout">
                        {sortedProducts.map((product, index) => (
                            <motion.div
                                key={product.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3, delay: index * 0.05 }}
                                className={product.featured ? 'lg:col-span-2' : ''}
                            >
                                <ProductCard product={product} onAddToCart={onAddToCart} />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {sortedProducts.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-2xl text-clay-500">No products found matching your criteria.</p>
                    </div>
                )}
            </div>
        </section>
    );
};

export default ProductGrid;
