# Hostinger Deployment Guide

This guide will help you deploy your Hymns Ai React website on Hostinger.

## Prerequisites

- Hostinger hosting account
- Access to File Manager or FTP
- Node.js installed locally (for building)

## Step 1: Build Your React App Locally

1. **Build the production version**:
   ```bash
   npm install
   npm run build
   ```

2. **Verify the build**:
   - A `build` folder will be created
   - Check that all files are generated correctly

## Step 2: Upload to Hostinger

### Option A: Using File Manager (Easiest)

1. **Login to Hostinger hPanel**
2. **Go to File Manager**
3. **Navigate to `public_html`** (or your domain's root folder)
4. **Delete default files** (if any) like `index.html`, `default.html`
5. **Upload all files from the `build` folder**:
   - Select all files in the `build` folder
   - Upload them to `public_html`
   - Make sure `index.html` is in the root

### Option B: Using FTP

1. **Get FTP credentials** from Hostinger hPanel:
   - Go to **FTP Accounts** in hPanel
   - Note your FTP host, username, and password

2. **Use FTP client** (FileZilla, WinSCP, etc.):
   - Connect to your Hostinger server
   - Navigate to `public_html`
   - Upload all files from the `build` folder

## Step 3: Configure .htaccess for React Router

Create a `.htaccess` file in your `public_html` folder with this content:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteCond %{REQUEST_FILENAME} !-l
  RewriteRule . /index.html [L]
</IfModule>

# Enable compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript application/json
</IfModule>

# Browser caching
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/gif "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
  ExpiresByType text/javascript "access plus 1 month"
</IfModule>
```

## Step 4: Verify Deployment

1. **Visit your website** at `https://yourdomain.com`
2. **Check all pages** work correctly
3. **Test the contact form**
4. **Verify all assets load** (images, CSS, JS)

## Step 5: Configure EmailJS for Production

1. **Update EmailJS settings**:
   - Go to your EmailJS dashboard
   - Update allowed origins to include your domain
   - Verify your `src/config/emailjs.config.js` has correct credentials

2. **Test the contact form** on your live site

## Troubleshooting

### Issue: Blank page or 404 errors

**Solution**: 
- Make sure `.htaccess` file is uploaded
- Verify `index.html` is in the root directory
- Check file permissions (should be 644 for files, 755 for folders)

### Issue: Assets not loading (CSS/JS not found)

**Solution**:
- Check that all files from `build` folder are uploaded
- Verify file paths in browser console
- Make sure `build/static` folder is uploaded

### Issue: Contact form not working

**Solution**:
- Check EmailJS configuration
- Verify EmailJS allows your domain
- Check browser console for errors
- Test with browser developer tools

### Issue: Slow loading

**Solution**:
- Enable GZIP compression (via `.htaccess`)
- Enable browser caching (via `.htaccess`)
- Consider using Hostinger's CDN if available

## File Structure on Hostinger

Your `public_html` should look like this:

```
public_html/
├── index.html
├── .htaccess
├── static/
│   ├── css/
│   ├── js/
│   └── media/
├── manifest.json
└── robots.txt
```

## Updating Your Website

When you make changes:

1. **Build locally**:
   ```bash
   npm run build
   ```

2. **Delete old files** from `public_html` (or use FTP to overwrite)

3. **Upload new files** from `build` folder

4. **Clear browser cache** and test

## SSL Certificate

Hostinger provides free SSL certificates:

1. Go to **SSL** in hPanel
2. Enable **Let's Encrypt SSL**
3. Wait a few minutes for activation
4. Your site will be accessible via HTTPS

## Performance Tips

1. **Enable caching** (via `.htaccess`)
2. **Optimize images** before uploading
3. **Use CDN** if available in Hostinger
4. **Minify assets** (React build already does this)

## Support

- Hostinger Support: https://www.hostinger.com/contact
- Hostinger Knowledge Base: https://support.hostinger.com

---

## Quick Checklist

- [ ] Built the React app (`npm run build`)
- [ ] Uploaded all files from `build` folder to `public_html`
- [ ] Created `.htaccess` file for React routing
- [ ] Verified `index.html` is in root directory
- [ ] Tested website on live domain
- [ ] Configured EmailJS for production domain
- [ ] Enabled SSL certificate
- [ ] Tested contact form

---

**Your website should now be live on Hostinger! 🚀**

