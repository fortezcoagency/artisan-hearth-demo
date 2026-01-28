/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'warm-brown': '#4A3728',
                'soft-orange': '#D97706',
                'cream': '#FFFDF5',
                'clay': {
                    50: '#F9F7F2',
                    100: '#F2EDE4',
                    200: '#E5DCC9',
                    500: '#A69277',
                    700: '#73634F',
                },
            },
            fontFamily: {
                'display': ['Outfit', 'sans-serif'],
                'sans': ['Inter', 'sans-serif'],
            },
            boxShadow: {
                'clay': '8px 8px 16px #d1ccc1, -8px -8px 16px #ffffff',
                'clay-inset': 'inset 8px 8px 16px #d1ccc1, inset -8px -8px 16px #ffffff',
            },
        },
    },
    plugins: [],
}
