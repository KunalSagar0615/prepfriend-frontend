/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#2F6B4F",
        slate: {50:'#F6F5F0',100:'#eeeee7',200:'#dedfd6',300:'#c5ccc3',400:'#9aa99e',500:'#65766a',600:'#526358',700:'#3d5045',800:'#29392f',900:'#1F2A24',950:'#151e19'},
        sky: {50:'#F6F5F0',100:'#e3eee6',200:'#c8e0d0',300:'#a2c9b0',400:'#80b497',500:'#2F6B4F',600:'#285b43',700:'#214c38',800:'#1c3e2e',900:'#193326',950:'#14271d'},
        terracotta: '#D97757',
      },
      boxShadow: {
        soft: "0 12px 35px -18px rgb(31 42 36 / 0.25)",
      },
    },
  },
  plugins: [],
};
