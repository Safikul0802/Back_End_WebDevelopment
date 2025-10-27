/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./views/*.html",
    "./views/**/*.{html,ejs}",
    "./public/**/*.js",
    "./routes/**/*.js"
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}