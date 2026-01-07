# EmailJS Setup Instructions

This guide will help you set up EmailJS to receive email notifications when clients submit the contact form.

## Step 1: Create EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Click "Sign Up" and create a free account
3. Verify your email address

## Step 2: Add Email Service

1. Go to **Email Services** in the dashboard
2. Click **Add New Service**
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the setup instructions for your provider
5. Note your **Service ID** (you'll need this later)

## Step 3: Create Email Template

1. Go to **Email Templates** in the dashboard
2. Click **Create New Template**
3. Use this template structure:

**Subject:**
```
New Contact Form Submission from {{from_name}}
```

**Content:**
```
Hello,

You have received a new contact form submission from your website.

Name: {{from_name}}
Email: {{from_email}}
Reply To: {{reply_to}}

Message:
{{message}}

---
This email was sent from Hymns Ai website contact form.
```

4. Save the template and note your **Template ID**

## Step 4: Get Your Public Key

1. Go to **Account** > **General**
2. Find your **Public Key** (or go to **API Keys**)
3. Copy your Public Key

## Step 5: Configure the Application

1. Open `src/config/emailjs.config.js`
2. Replace the placeholder values:

```javascript
export const emailjsConfig = {
  publicKey: 'YOUR_ACTUAL_PUBLIC_KEY',      // From Step 4
  serviceId: 'YOUR_ACTUAL_SERVICE_ID',       // From Step 2
  templateId: 'YOUR_ACTUAL_TEMPLATE_ID',     // From Step 3
  recipientEmail: 'hymnsbharat2019@gmail.com' // Your email
};
```

## Step 6: Test the Form

1. Start your development server: `npm start`
2. Fill out the contact form on your website
3. Submit the form
4. Check your email inbox for the notification

## Important Notes

- **Free Plan Limits**: EmailJS free plan allows 200 emails per month
- **Local Storage Backup**: Even if EmailJS fails, submissions are saved to browser localStorage
- **View Local Submissions**: Open browser console and check localStorage for 'contactSubmissions'
- **Security**: Never commit your actual EmailJS credentials to public repositories

## Troubleshooting

### Emails not sending?
1. Check browser console for errors
2. Verify all IDs and keys are correct in `emailjs.config.js`
3. Make sure your email service is connected in EmailJS dashboard
4. Check EmailJS dashboard for usage limits

### Want to view submissions without EmailJS?
Submissions are automatically saved to browser localStorage. You can view them by:
1. Opening browser Developer Tools (F12)
2. Go to Application/Storage tab
3. Find "Local Storage" > your domain
4. Look for "contactSubmissions" key

## Alternative: View Submissions in Console

You can also add this code temporarily to view all submissions:

```javascript
// In browser console
const submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
console.table(submissions);
```

