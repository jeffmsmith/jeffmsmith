import defaultTheme from 'tailwindcss/defaultTheme';

export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                'topColor': '#8e4d57',
                'heading': '#fcfbfc',
            },
        }
    },
    plugins: [],
}
