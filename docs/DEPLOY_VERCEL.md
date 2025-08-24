# Deploy to Vercel (Vite + React + TS)

## Prereqs
- Node.js 18+ and npm
- A Vercel account (free)

## Steps
1. **Install deps**
   ```bash
   npm install
   ```

2. **Run locally**
   ```bash
   npm run dev
   ```

3. **Initialize Git (optional but recommended)**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: security portfolio"
   ```

4. **Deploy**
   - Push to GitHub and click **New Project** in Vercel, or
   - Use the Vercel CLI:
     ```bash
     npm i -g vercel
     vercel
     ```

Vercel will auto-detect a Vite React app. Build command is `npm run build`, output directory is `dist/`.
