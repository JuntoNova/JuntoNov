/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./*.html",
    "./costs/**/*.html",
    "./*.js",
    "./assets/**/*.js",
  ],
  // Classes toggled or concatenated in JS. The scanner usually finds the
  // complete tokens, but these stay in the stylesheet even if a future edit
  // splits the string.
  safelist: [
    "hidden",
    "font-semibold",
    "font-medium",
    "hover:bg-slate-50",
    "sm:block",
    "sm:hidden",
    "sm:inline",
    "top-3",
    "right-3",
    "bottom-3",
    "left-3",
    "text-left",
    "text-right",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
