export default {
  name: 'BNK Chicken Staff Invoice Desk',
  logo: './assets/bnklogo-full.webp',
  server: { enabled: false },
  database: { enabled: false },
  build: {
    command: 'mkdir -p dist && cp index.html app.js styles.css robots.txt sitemap.xml manus-routes.json dist/ && cp -R assets data dist/',
    outputDirectory: 'dist'
  },
  publish: { auto: false }
};
