# Email Notification Setup for Google Forms

To receive email notifications when someone submits the booking form, follow these steps:

## Method 1: Google Forms Built-in Email Notifications (Recommended)

1. **Open your Google Form:**
   - Go to: https://docs.google.com/forms/d/e/1FAIpQLScf6-328NRLQGEtjBIA359VSdAA9K3gj5j2s8UEPAkLlg899A/viewform
   - Click on the **Responses** tab at the top

2. **Enable Email Notifications:**
   - Click on the three dots (⋮) next to the "Responses" heading
   - Select **"Get email notifications for new responses"**
   - You will now receive an email every time someone submits the form

3. **Optional - Set up Response Destination:**
   - In the Responses tab, click on the **Google Sheets icon** (green icon)
   - This will create a Google Sheet that automatically collects all form responses
   - You can also set up email notifications from Google Sheets

## Method 2: Google Apps Script (For Custom Email Templates)

If you want to send custom emails with specific formatting, you can use Google Apps Script:

1. **Open your Google Form's linked spreadsheet** (or create one from Responses tab)
2. Go to **Extensions** → **Apps Script**
3. Paste this code:

```javascript
function onFormSubmit(e) {
  var email = "your-email@example.com"; // Change this to your email
  var subject = "New FunDay Booking Submission";
  var message = "A new booking has been submitted!\n\n";
  
  // Get form responses
  var responses = e.values;
  var form = FormApp.getActiveForm();
  var items = form.getItems();
  
  // Build email message
  for (var i = 0; i < items.length; i++) {
    message += items[i].getTitle() + ": " + responses[i] + "\n";
  }
  
  // Send email
  MailApp.sendEmail(email, subject, message);
}
```

4. **Set up the trigger:**
   - Click on the clock icon (Triggers) in the left sidebar
   - Click **"Add Trigger"**
   - Set the function to `onFormSubmit`
   - Set the event source to "From spreadsheet"
   - Set the event type to "On form submit"
   - Click **Save**

## Method 3: Use Google Forms Add-ons

You can also use third-party add-ons from the Google Workspace Marketplace:
- Go to your Google Form
- Click the three dots (⋮) → **Add-ons**
- Search for "Email Notifications" or "Form Notifications"
- Install and configure an add-on that suits your needs

---

**Note:** The embedded form on your booking page will automatically submit to your Google Form, and you'll receive notifications based on the method you choose above.
