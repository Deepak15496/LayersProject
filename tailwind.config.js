/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["*"],
  theme: {
    extend: {
        screens:{
          'extraSmall': {'max':'420px'},
          'vsmall':{'max':'749px'},
          'mSmall': {'max': '860px'},
          'small':{'max':'1200px'}
      }
    },
  },
  plugins: [],
}

