/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {},
    },
    corePlugins: {
        justifySelf: true, // Enable justify-self utilities
      },
    plugins: [],
  }