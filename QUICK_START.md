# Quick Start Guide - Booking Form Setup

## Option 1: Use Embedded Google Form (Easiest - Recommended)

The form is already embedded and appearing on your website. To send confirmation emails:

### Step 1: Set up Google Apps Script for Email Notifications

1. **Open your Google Form:**
   - Go to: https://docs.google.com/forms/d/e/1FAIpQLScf6-328NRLQGEtjBIA359VSdAA9K3gj5j2s8UEPAkLlg899A/viewform
   - Click the **Responses** tab
   - Click the **Google Sheets icon** (green icon) to create a linked spreadsheet

2. **Add Google Apps Script:**
   - In the spreadsheet, go to **Extensions** → **Apps Script**
   - Delete any existing code and paste this:

```javascript
function onFormSubmit(e) {
  // Get the form response
  var formResponse = e.values;
  var sheet = e.source.getActiveSheet();
  var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  
  // Find email column (adjust index if needed)
  var emailIndex = headers.indexOf('Email Address') + 1; // +1 because arrays are 0-indexed but getRange is 1-indexed
  var nameIndex = headers.indexOf('Full Name') + 1;
  var dateIndex = headers.indexOf('Preferred Date') + 1;
  var timeIndex = headers.indexOf('Preferred Time') + 1;
  
  // Get values
  var userEmail = formResponse[emailIndex - 1];
  var userName = formResponse[nameIndex - 1] || 'Guest';
  var bookingDate = formResponse[dateIndex - 1];
  var bookingTime = formResponse[timeIndex - 1];
  
  // Email subject and body
  var subject = 'Thank you for booking with FunDay!';
  var body = 'Hello ' + userName + ',\n\n' +
             'Thank you for booking with FunDay! We\'re excited to have you join us.\n\n' +
             'Your Booking Details:\n' +
             '- Date: ' + bookingDate + '\n' +
             '- Time: ' + bookingTime + '\n\n' +
             'We\'ll contact you soon to confirm your reservation and provide more details.\n\n' +
             'Best regards,\n' +
             'The FunDay Team';
  
  // Send email to the person who submitted the form
  MailApp.sendEmail({
    to: userEmail,
    subject: subject,
    body: body
  });
}
```

3. **Set up the trigger:**
   - Click the **clock icon** (Triggers) in the left sidebar
   - Click **Add Trigger**
   - Set:
     - Function: `onFormSubmit`
     - Event source: `From spreadsheet`
     - Event type: `On form submit`
   - Click **Save**
   - Authorize the script when prompted

4. **Test it:**
   - Submit a test form
   - Check that an email is sent to the email address in the form

---

## Option 2: Use Custom Form with EmailJS

If you prefer the custom form (currently in booking.html), you need to:

1. **Get Google Form Field IDs:**
   - Open your Google Form
   - Right-click on the form → **Inspect** (or press F12)
   - Click on each field and look for `name="entry.XXXXXXX"` in the HTML
   - Update the `name` attributes in `booking.html` to match

2. **Set up EmailJS:**
   - Follow the instructions in `EMAILJS_SETUP.md`
   - Update `script.js` with your EmailJS keys

---

## Which Option Should I Use?

- **Option 1 (Recommended):** Easier setup, uses Google's built-in services, no additional accounts needed
- **Option 2:** More control over form appearance, requires EmailJS account and field ID mapping

The embedded Google Form (Option 1) is already working on your website and just needs the email script setup!
