/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                brand: "#738F1E",
                iconbg: "#E6F4D7"
            },
            animation: {
                logoUp: "logoUp 1.2s ease-out forwards",
                introFade: "introFade 0.8s ease forwards",
                pageFade: "pageFade 0.8s ease forwards"
            },
            keyframes: {
                logoUp: {
                    "0%": { transform: "translateY(120px) scale(0.9)", opacity: "0" },
                    "100%": { transform: "translateY(0) scale(1)", opacity: "1" }
                },
                introFade: {
                    "0%": { opacity: "1" },
                    "100%": { opacity: "0", visibility: "hidden" }
                },
                pageFade: {
                    "0%": { opacity: "0", transform: "translateY(20px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" }
                }
            }
        }
    },
    plugins: [],
}
