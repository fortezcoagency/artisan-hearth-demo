import { createContext, useContext, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ToastContext = createContext();

export const useToast = () => useContext(ToastContext);

export const ToastProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);

    const addToast = (message, type = 'info') => {
        const id = Date.now();
        setToasts((prev) => [...prev, { id, message, type }]);
    };

    const removeToast = (id) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    };

    return (
        <ToastContext.Provider value={{ addToast }}>
            {children}
            <div className="fixed bottom-8 right-8 z-[200] space-y-4">
                <AnimatePresence>
                    {toasts.map((toast) => (
                        <motion.div
                            key={toast.id}
                            initial={{ opacity: 0, x: 50, scale: 0.8 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            exit={{ opacity: 0, x: 20, scale: 0.8 }}
                            onAnimationComplete={() => {
                                setTimeout(() => removeToast(toast.id), 3000);
                            }}
                            className={`px-6 py-4 rounded-2xl shadow-lg border border-white border-opacity-40 backdrop-blur-md flex items-center gap-3 min-w-[300px] ${toast.type === 'success' ? 'bg-green-100/90 text-green-800' :
                                    toast.type === 'error' ? 'bg-red-100/90 text-red-800' :
                                        'bg-white/90 text-warm-brown'
                                }`}
                        >
                            <span className="text-2xl">
                                {toast.type === 'success' ? '✨' : toast.type === 'error' ? '⚠️' : 'ℹ️'}
                            </span>
                            <p className="font-semibold">{toast.message}</p>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </ToastContext.Provider>
    );
};
