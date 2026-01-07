# 🚀 Quick Deploy Guide

## Fastest Way to Deploy (5 minutes)

### Step 1: Push to GitHub

If you haven't already, create a GitHub repository:

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Hymns Ai website"

# Create repository on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Vercel (Easiest)

1. Go to [https://vercel.com](https://vercel.com)
2. Click "Sign Up" → Use GitHub
3. Click "New Project"
4. Import your repository
5. Click "Deploy" (no configuration needed!)
6. Wait 1-2 minutes
7. **Done!** Your site is live! 🎉

Your site URL will be: `https://your-project-name.vercel.app`

---

### Alternative: Deploy to Netlify

1. Go to [https://www.netlify.com](https://www.netlify.com)
2. Click "Sign up" → Use GitHub
3. Click "Add new site" → "Import an existing project"
4. Select your repository
5. Build settings (auto-detected):
   - Build command: `npm run build`
   - Publish directory: `build`
6. Click "Deploy site"
7. **Done!** Your site is live! 🎉

Your site URL will be: `https://your-project-name.netlify.app`

---

## After Deployment

1. ✅ Test your live website
2. ✅ Configure EmailJS (update `src/config/emailjs.config.js` with your credentials)
3. ✅ Test the contact form
4. ✅ (Optional) Add a custom domain

---

## That's it! Your website is live! 🚀

