# Setup Guide - Booking Form with Excel/Sheets Integration

This guide will help you set up the booking form to save data to Google Sheets (which can be exported as Excel) with auto-generated IDs.

## Step 1: Create Google Apps Script Web App

1. **Go to Google Apps Script:**
   - Visit: https://script.google.com/
   - Click **New Project**

2. **Paste this code:**

```javascript
function doPost(e) {
  try {
    // Parse the incoming data
    const data = JSON.parse(e.postData.contents);
    
    // Get or create the spreadsheet
    const spreadsheetId = 'YOUR_SPREADSHEET_ID'; // Replace with your Google Sheet ID
    const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
    let sheet = spreadsheet.getSheetByName('Bookings');
    
    // Create sheet if it doesn't exist
    if (!sheet) {
      sheet = spreadsheet.insertSheet('Bookings');
      // Add headers
      sheet.getRange(1, 1, 1, 6).setValues([['ID', 'Full Name', 'Email', 'Phone', 'Payment Photo', 'Timestamp']]);
      sheet.getRange(1, 1, 1, 6).setFontWeight('bold');
    }
    
    // Prepare row data
    const rowData = [
      data.id,
      data.fullName,
      data.email,
      data.phone,
      data.photoFileName, // Store filename, photo is in base64 format
      data.timestamp
    ];
    
    // Add data to sheet
    sheet.appendRow(rowData);
    
    // Save payment photo to Google Drive (optional)
    if (data.paymentPhoto) {
      try {
        const folder = DriveApp.getFolderById('YOUR_DRIVE_FOLDER_ID'); // Optional: Create a folder for photos
        const blob = Utilities.newBlob(Utilities.base64Decode(data.paymentPhoto.split(',')[1]), 'image/png', data.photoFileName);
        const file = folder.createFile(blob);
        // Update the cell with the file link
        const lastRow = sheet.getLastRow();
        sheet.getRange(lastRow, 5).setValue(file.getUrl());
      } catch (err) {
        console.log('Photo upload error:', err);
      }
    }
    
    // Send confirmation email to user
    try {
      const subject = 'FunDay Booking Confirmation';
      const body = `Hello ${data.fullName},\n\n` +
                   `Thank you for booking with FunDay!\n\n` +
                   `Your Booking Details:\n` +
                   `Booking ID: ${data.id}\n` +
                   `Name: ${data.fullName}\n` +
                   `Email: ${data.email}\n` +
                   `Phone: ${data.phone}\n\n` +
                   `We'll contact you soon to confirm your reservation.\n\n` +
                   `Best regards,\n` +
                   `The FunDay Team`;
      
      MailApp.sendEmail({
        to: data.email,
        subject: subject,
        body: body
      });
    } catch (err) {
      console.log('Email error:', err);
    }
    
    return ContentService.createTextOutput(JSON.stringify({success: true, id: data.id}))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({success: false, error: error.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput('Booking Form API is running');
}
```

3. **Create a Google Sheet:**
   - Go to Google Sheets: https://sheets.google.com/
   - Create a new spreadsheet
   - Name it "FunDay Bookings"
   - Copy the Spreadsheet ID from the URL (the long string between `/d/` and `/edit`)
   - Replace `YOUR_SPREADSHEET_ID` in the script with this ID

4. **Optional - Create Drive Folder for Photos:**
   - Go to Google Drive
   - Create a folder named "FunDay Payment Photos"
   - Right-click the folder → Share → Get link
   - Copy the Folder ID from the URL
   - Replace `YOUR_DRIVE_FOLDER_ID` in the script (or remove this section if you don't want to store photos)

5. **Deploy as Web App:**
   - Click **Deploy** → **New deployment**
   - Click the gear icon ⚙️ next to "Select type" → **Web app**
   - Description: "FunDay Booking Form API"
   - Execute as: **Me**
   - Who has access: **Anyone** (or "Anyone with Google account" for more security)
   - Click **Deploy**
   - Copy the **Web App URL** (you'll need this for step 2)

6. **Authorize the Script:**
   - Click **Authorize access**
   - Choose your Google account
   - Click **Advanced** → **Go to [Project Name] (unsafe)**
   - Click **Allow**

## Step 2: Update script.js

1. Open `script.js` in your project
2. Find this line:
   ```javascript
   const scriptURL = 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL';
   ```
3. Replace `YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL` with the Web App URL you copied in Step 1

## Step 3: Test the Form

1. Open `booking.html` in your browser
2. Fill out the form with test data
3. Upload a test payment photo
4. Submit the form
5. Check your Google Sheet - you should see the data with an ID
6. Check the email address you entered - you should receive a confirmation email

## Step 4: Export to Excel

To export your Google Sheet as Excel:

1. Open your Google Sheet
2. Go to **File** → **Download** → **Microsoft Excel (.xlsx)**
3. The Excel file will be downloaded with all your booking data

## Data Structure

Your Google Sheet will have these columns:
- **ID**: Auto-generated unique ID (e.g., FD-1234567890-123)
- **Full Name**: Customer's full name
- **Email**: Customer's email address
- **Phone**: Customer's phone number
- **Payment Photo**: Link to the uploaded photo (stored in Google Drive)
- **Timestamp**: Date and time of submission

## Troubleshooting

- **Form not submitting:** Check browser console (F12) for errors
- **Data not appearing in sheet:** Verify the Spreadsheet ID is correct
- **Email not sending:** Check that MailApp is authorized in the script
- **Photo not uploading:** Verify Drive folder permissions and folder ID

## Security Notes

- The Web App URL should be kept private or use "Anyone with Google account" access
- Consider adding rate limiting for production use
- Validate data on the server side (Google Apps Script) as well






web url

https://script.google.com/macros/s/AKfycbxrUaR0BwgkNknKeZTKTlwe68ISjioIFrbbsXQ686JP4utN-WnKWPlL97KuBVbamLIO/exec




dep url

AKfycbxrUaR0BwgkNknKeZTKTlwe68ISjioIFrbbsXQ686JP4utN-WnKWPlL97KuBVbamLIO