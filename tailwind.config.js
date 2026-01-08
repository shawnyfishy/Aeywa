/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'apple-gray': '#F5F5F7',
                'apple-dark': '#000000', // Deep Onyx
                'apple-dark-card': '#1C1C1E',
            },
            fontFamily: {
                sans: [
                    '-apple-system',
                    'BlinkMacSystemFont',
                    '"Inter"',
                    '"Segoe UI"',
                    'Roboto',
                    'Helvetica',
                    'Arial',
                    'sans-serif',
                ],
            },
            borderRadius: {
                '3xl': '24px',
            }
        },
    },
    plugins: [],
}
