Valentine's Proposal App - Setup & Deployment Guide
===================================================

Running Locally:
1. Open your terminal in the project folder.
2. Install dependencies:
   npm install
3. Start the development server:
   npm run dev
4. Open the localhost URL provided in the terminal.

Deployment (Deploy Ready):
1. Create a production build:
   npm run build
   
   This will create a `dist` folder containing the optimized HTML, CSS, and JS files.

2. Deploy the `dist` folder:
   - Netlify: Drag and drop the `dist` folder into the Netlify dashboard.
   - Vercel: Run `npm install -g vercel` then `vercel deploy --prod`.
   - GitHub Pages: You can use the `gh-pages` package to push the `dist` folder to a branch.
