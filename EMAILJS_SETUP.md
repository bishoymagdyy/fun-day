# EmailJS Setup Guide - Send Confirmation Emails

This guide will help you set up EmailJS to send confirmation emails to users when they submit the booking form.

## Step 1: Create an EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account (free tier allows 200 emails/month)
3. Verify your email address

## Step 2: Add Email Service

1. In your EmailJS dashboard, go to **Email Services**
2. Click **Add New Service**
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the setup instructions to connect your email account
5. Note down your **Service ID** (e.g., `service_abc123`)

## Step 3: Create Email Template

1. Go to **Email Templates** in the dashboard
2. Click **Create New Template**
3. Use this template:

**Template Name:** FunDay Booking Confirmation

**Subject:** Thank you for booking with FunDay!

**Content:**
```
Hello {{to_name}},

Thank you for booking with FunDay! We're excited to have you join us.

Your Booking Details:
- Date: {{booking_date}}
- Time: {{booking_time}}
- Number of Participants: {{participants}}
- Activity: {{activity}}

We'll contact you soon to confirm your reservation and provide more details.

Best regards,
The FunDay Team
```

4. Note down your **Template ID** (e.g., `template_xyz789`)

## Step 4: Get Your Public Key

1. Go to **Account** → **General**
2. Find your **Public Key** (e.g., `abcdefghijklmnop`)
3. Copy this key

## Step 5: Update script.js

Open `script.js` and replace these placeholders:

1. Replace `YOUR_PUBLIC_KEY` with your EmailJS Public Key (line 3)
2. Replace `YOUR_SERVICE_ID` with your Service ID (line 58)
3. Replace `YOUR_TEMPLATE_ID` with your Template ID (line 58)

Example:
```javascript
emailjs.init("abcdefghijklmnop"); // Your public key

// Later in the code:
emailjs.send('service_abc123', 'template_xyz789', emailParams)
```

## Step 6: Get Google Form Field IDs

To make the form submit correctly to Google Forms, you need to get the field entry IDs:

1. Open your Google Form: https://docs.google.com/forms/d/e/1FAIpQLScf6-328NRLQGEtjBIA359VSdAA9K3gj5j2s8UEPAkLlg899A/viewform
2. Right-click on the form and select **Inspect** (or press F12)
3. Click on a form field
4. Look for the `name` attribute in the HTML - it will look like `entry.1234567890`
5. Update the `name` attributes in `booking.html` to match your actual Google Form field IDs

**Alternative Method:**
1. Open your Google Form in edit mode
2. Click on a question field
3. Look at the URL - it may contain the entry ID
4. Or use browser developer tools to inspect the form fields

## Step 7: Test the Form

1. Open `booking.html` in your browser
2. Fill out and submit the form
3. Check that:
   - The form submits to Google Forms (check your Google Form responses)
   - A confirmation email is sent to the email address entered in the form

## Troubleshooting

- **Emails not sending:** Check the browser console (F12) for error messages
- **Form not submitting to Google Forms:** Verify the field entry IDs match your Google Form
- **EmailJS errors:** Make sure your Public Key, Service ID, and Template ID are correct

## Free Tier Limits

EmailJS free tier includes:
- 200 emails per month
- Basic email templates
- Standard support

For more emails, consider upgrading to a paid plan.
