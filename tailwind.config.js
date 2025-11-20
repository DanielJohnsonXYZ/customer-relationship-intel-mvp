/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#0a0a0a',
                foreground: '#ffffff',
                primary: {
                    DEFAULT: '#3b82f6',
                    foreground: '#ffffff',
                },
                secondary: {
                    DEFAULT: '#1e293b',
                    foreground: '#ffffff',
                },
                accent: {
                    DEFAULT: '#8b5cf6',
                    foreground: '#ffffff',
                },
                muted: {
                    DEFAULT: '#1f2937',
                    foreground: '#9ca3af',
                },
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
