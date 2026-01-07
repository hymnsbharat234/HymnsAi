# Deployment Guide - Free Hosting Options

This guide will help you deploy your Hymns Ai website for free using various platforms.

## 🚀 Option 1: Vercel (Recommended - Easiest)

Vercel is the easiest and most popular option for React apps.

### Steps:

1. **Install Vercel CLI** (optional, but recommended):
   ```bash
   npm install -g vercel
   ```

2. **Deploy via Vercel Dashboard**:
   - Go to [https://vercel.com](https://vercel.com)
   - Sign up with GitHub, GitLab, or Bitbucket
   - Click "New Project"
   - Import your repository
   - Vercel will auto-detect React and configure everything
   - Click "Deploy"

3. **Deploy via CLI** (alternative):
   ```bash
   # In your project directory
   vercel
   ```
   - Follow the prompts
   - Your site will be live in minutes!

### Features:
- ✅ Free SSL certificate
- ✅ Custom domain support
- ✅ Automatic deployments on git push
- ✅ Preview deployments for pull requests
- ✅ Global CDN
- ✅ No credit card required

### Your site will be live at:
`https://your-project-name.vercel.app`

---

## 🌐 Option 2: Netlify (Also Very Easy)

Netlify is another excellent free option.

### Steps:

1. **Deploy via Netlify Dashboard**:
   - Go to [https://www.netlify.com](https://www.netlify.com)
   - Sign up with GitHub, GitLab, or Bitbucket
   - Click "Add new site" > "Import an existing project"
   - Select your repository
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `build`
   - Click "Deploy site"

2. **Deploy via Netlify CLI** (alternative):
   ```bash
   # Install Netlify CLI
   npm install -g netlify-cli
   
   # Login
   netlify login
   
   # Deploy
   netlify deploy --prod
   ```

### Features:
- ✅ Free SSL certificate
- ✅ Custom domain support
- ✅ Form handling (great for your contact form!)
- ✅ Automatic deployments
- ✅ Preview deployments
- ✅ Global CDN

### Your site will be live at:
`https://your-project-name.netlify.app`

---

## 📦 Option 3: GitHub Pages

Free hosting directly from your GitHub repository.

### Steps:

1. **Install gh-pages package**:
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**:
   Add these scripts:
   ```json
   "homepage": "https://yourusername.github.io/hymns-ai-website",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d build"
   }
   ```

3. **Deploy**:
   ```bash
   npm run deploy
   ```

4. **Enable GitHub Pages**:
   - Go to your repository on GitHub
   - Settings > Pages
   - Source: Select "gh-pages" branch
   - Save

### Your site will be live at:
`https://yourusername.github.io/hymns-ai-website`

---

## 🔧 Option 4: Render

Another great free hosting option.

### Steps:

1. Go to [https://render.com](https://render.com)
2. Sign up with GitHub
3. Click "New" > "Static Site"
4. Connect your repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `build`
6. Click "Create Static Site"

### Features:
- ✅ Free SSL
- ✅ Custom domains
- ✅ Auto-deploy from Git

---

## 📝 Pre-Deployment Checklist

Before deploying, make sure:

- [ ] All dependencies are installed (`npm install`)
- [ ] The app builds successfully (`npm run build`)
- [ ] EmailJS is configured (if using contact form)
- [ ] All environment variables are set (if any)
- [ ] Test the contact form locally
- [ ] Check all links and navigation work

---

## 🔐 Environment Variables (if needed)

If you need to use environment variables:

### For Vercel:
1. Go to Project Settings > Environment Variables
2. Add your variables
3. Redeploy

### For Netlify:
1. Go to Site Settings > Build & Deploy > Environment
2. Add your variables
3. Redeploy

### For local development:
Create a `.env` file (don't commit this):
```
REACT_APP_EMAILJS_PUBLIC_KEY=your_key_here
```

---

## 🎯 Recommended: Vercel or Netlify

**I recommend Vercel** because:
- Easiest setup (just connect GitHub and deploy)
- Best performance
- Great developer experience
- Free tier is very generous

**Or Netlify** if you want:
- Built-in form handling
- More advanced features
- Also very easy to use

---

## 🚀 Quick Deploy Commands

### Vercel:
```bash
npm install -g vercel
vercel
```

### Netlify:
```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod
```

---

## 📞 Need Help?

- Vercel Docs: https://vercel.com/docs
- Netlify Docs: https://docs.netlify.com
- GitHub Pages Docs: https://pages.github.com

---

## ✅ After Deployment

1. Test your live site
2. Set up a custom domain (optional)
3. Configure EmailJS with your production URL
4. Test the contact form
5. Share your website! 🎉

