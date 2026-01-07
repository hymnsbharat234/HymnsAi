# Hymns Ai Website

A modern, responsive website for Hymns Ai - a company specializing in AI products and agentic AI model development.

## Features

- 🎨 Modern, beautiful UI/UX design
- 📱 Fully responsive (mobile, tablet, desktop)
- ⚡ Built with React.js
- 🚀 Smooth scrolling navigation
- 📧 Contact form
- 🎯 SEO-friendly structure

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## 🚀 Deployment

Deploy your website for free! See `DEPLOYMENT.md` for detailed instructions.

### Deployment Options:

**Hostinger** (Traditional Hosting):
- See `HOSTINGER_DEPLOYMENT.md` for step-by-step guide
- Build: `npm run build`
- Upload `build` folder contents to `public_html`

**Vercel** (Recommended - Easiest):
```bash
npm install -g vercel
vercel
```

**Netlify**:
```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod
```

All platforms offer:
- ✅ Free/Paid hosting options
- ✅ Free SSL certificates
- ✅ Custom domain support
- ✅ Global CDN

## Project Structure

```
src/
  ├── components/
  │   ├── Header.js       # Navigation header
  │   ├── Hero.js         # Hero section
  │   ├── About.js        # About section
  │   ├── Services.js     # Services section
  │   ├── Contact.js      # Contact form
  │   └── Footer.js       # Footer
  ├── App.js              # Main app component
  ├── index.js            # React entry point
  └── index.css           # Global styles
```

## Technologies Used

- React 18
- CSS3 (Custom properties, Grid, Flexbox)
- Modern JavaScript (ES6+)

## Contact Form Setup

The contact form is configured to send email notifications using EmailJS. 

### Quick Setup:
1. See `EMAILJS_SETUP.md` for detailed EmailJS configuration instructions
2. Update `src/config/emailjs.config.js` with your EmailJS credentials
3. Install dependencies: `npm install`

### Form Submissions:
- **With EmailJS**: Submissions are sent to your email AND saved to localStorage
- **Without EmailJS**: Submissions are saved to browser localStorage as backup
- **View Submissions**: Open browser console and run `viewSubmissions()` or check localStorage

### View Saved Submissions:
In browser console:
```javascript
// View all submissions
const submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
console.table(submissions);

// Or use the utility (if imported)
viewSubmissions();
```

## Customization

You can easily customize:
- Colors in `src/index.css` (CSS variables)
- Content in component files
- Styling in individual component CSS files
- EmailJS configuration in `src/config/emailjs.config.js`

## License

© 2024 Hymns Ai. All rights reserved.


