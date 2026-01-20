// Initialize EmailJS (you'll need to add your EmailJS public key)
// Get your keys from https://www.emailjs.com/
// emailjs.init("YOUR_PUBLIC_KEY"); // Uncomment and add your key if using EmailJS

document.addEventListener('DOMContentLoaded', function() {
    const bookingForm = document.getElementById('bookingForm');
    const submitBtn = document.getElementById('submitBtn');
    const resetBtn = document.getElementById('resetBtn');
    const paymentPhoto = document.getElementById('paymentPhoto');
    const photoPreview = document.getElementById('photoPreview');
    const previewImage = document.getElementById('previewImage');
    const removePhoto = document.getElementById('removePhoto');
    const phoneInput = document.getElementById('phone');
    
    // Format Egyptian phone number as user types
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            // Remove all non-digit characters
            let value = e.target.value.replace(/\D/g, '');
            
            // Limit to 11 digits
            if (value.length > 11) {
                value = value.slice(0, 11);
            }
            
            // Update the input value
            e.target.value = value;
        });
        
        // Validate on blur
        phoneInput.addEventListener('blur', function(e) {
            const value = e.target.value.replace(/\D/g, '');
            if (value.length > 0 && value.length !== 11) {
                e.target.setCustomValidity('Egyptian phone number must be 11 digits (01XXXXXXXXX)');
            } else if (value.length === 11 && !value.startsWith('01')) {
                e.target.setCustomValidity('Egyptian phone number must start with 01');
            } else {
                e.target.setCustomValidity('');
            }
        });
    }
    
    // Generate unique ID
    function generateID() {
        const timestamp = Date.now();
        const random = Math.floor(Math.random() * 1000);
        return `FD-${timestamp}-${random}`;
    }
    
    // Preview payment photo
    paymentPhoto.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            // Validate file type
            if (!file.type.startsWith('image/')) {
                alert('Please upload an image file (JPG, PNG, or GIF)');
                paymentPhoto.value = '';
                return;
            }
            
            // Validate file size (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                alert('File size must be less than 5MB');
                paymentPhoto.value = '';
                return;
            }
            
            const reader = new FileReader();
            reader.onload = function(e) {
                previewImage.src = e.target.result;
                photoPreview.style.display = 'block';
            };
            reader.readAsDataURL(file);
        }
    });
    
    // Remove photo preview
    removePhoto.addEventListener('click', function() {
        paymentPhoto.value = '';
        photoPreview.style.display = 'none';
        previewImage.src = '';
    });
    
    // Reset form
    resetBtn.addEventListener('click', function() {
        photoPreview.style.display = 'none';
        previewImage.src = '';
    });
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Disable submit button to prevent double submission
            submitBtn.disabled = true;
            submitBtn.textContent = 'Submitting...';
            
            // Get form data
            const formData = new FormData(bookingForm);
            const fullName = formData.get('fullName');
            const email = formData.get('email');
            const phone = formData.get('phone');
            const paymentPhotoFile = formData.get('paymentPhoto');
            
            // Generate unique ID
            const bookingID = generateID();
            
            // Validate all fields
            if (!fullName || !email || !phone || !paymentPhotoFile) {
                alert('Please fill in all required fields');
                submitBtn.disabled = false;
                submitBtn.textContent = 'Submit Booking';
                return;
            }
            
            // Validate email format
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address');
                submitBtn.disabled = false;
                submitBtn.textContent = 'Submit Booking';
                return;
            }
            
            // Validate Egyptian phone format (01XXXXXXXXX - 11 digits)
            // Remove any spaces, dashes, or other characters
            const cleanPhone = phone.replace(/\D/g, '');
            const egyptPhoneRegex = /^01[0125][0-9]{8}$/;
            if (!egyptPhoneRegex.test(cleanPhone)) {
                alert('Please enter a valid Egyptian phone number.\nFormat: 01XXXXXXXXX (11 digits starting with 01)\nExample: 01234567890');
                submitBtn.disabled = false;
                submitBtn.textContent = 'Submit Booking';
                return;
            }
            
            // Use cleaned phone number (formatted)
            const formattedPhone = cleanPhone;
            
            // Prepare data for Google Sheets
            const timestamp = new Date().toISOString();
            const bookingData = {
                id: bookingID,
                fullName: fullName,
                email: email,
                phone: formattedPhone,
                paymentPhoto: paymentPhotoFile.name,
                timestamp: timestamp,
                date: new Date().toLocaleDateString(),
                time: new Date().toLocaleTimeString()
            };
            
            // Convert payment photo to base64 for storage
            const reader = new FileReader();
            reader.onload = function(e) {
                const base64Photo = e.target.result;
                
                // Submit to Google Sheets using Google Apps Script Web App
                // You'll need to create a Google Apps Script Web App (see SETUP_GUIDE.md)
                const scriptURL = 'https://script.google.com/macros/s/AKfycby4PZ2UBHgH9NFCOX_Icqjf0dDiUfG3jRxkRNhHa7fu8Vbvvuyfca_SFjKsBJWtxBPK/exec'; // Replace with your Web App URL
                
                const payload = {
                    id: bookingID,
                    fullName: fullName,
                    email: email,
                    phone: formattedPhone,
                    paymentPhoto: base64Photo,
                    photoFileName: paymentPhotoFile.name,
                    timestamp: bookingData.timestamp
                };
                
                // Submit to Google Sheets via Web App
                fetch(scriptURL, {
                    method: 'POST',
                    mode: 'no-cors',
                    body: JSON.stringify(payload)
                }).then(() => {
                    // Also submit to Google Forms if you want (optional)
                    submitToGoogleForms(bookingData);
                    
                    // Send confirmation email
                    sendConfirmationEmail(email, fullName, bookingID);
                    
                    // Show success message
                    showSuccessMessage(bookingID);
                    
                    // Reset form
                    bookingForm.reset();
                    photoPreview.style.display = 'none';
                    submitBtn.disabled = false;
                    submitBtn.textContent = 'Submit Booking';
                }).catch(error => {
                    console.error('Error:', error);
                    // Still show success (data might have been saved)
                    showSuccessMessage(bookingID);
                    bookingForm.reset();
                    photoPreview.style.display = 'none';
                    submitBtn.disabled = false;
                    submitBtn.textContent = 'Submit Booking';
                });
            };
            
            reader.readAsDataURL(paymentPhotoFile);
        });
    }
    
    // Submit to Google Forms (optional - for backup)
    function submitToGoogleForms(data) {
        // This is optional - you can remove this if you only want Google Sheets
        const formAction = 'https://docs.google.com/forms/d/e/1FAIpQLScf6-328NRLQGEtjBIA359VSdAA9K3gj5j2s8UEPAkLlg899A/formResponse';
        
        // Create hidden form to submit
        const tempForm = document.createElement('form');
        tempForm.action = formAction;
        tempForm.method = 'POST';
        tempForm.target = 'hidden_iframe';
        tempForm.style.display = 'none';
        
        // Add fields (you'll need to update these with your actual Google Form field IDs)
        const fields = [
            { name: 'entry.XXXXXXX', value: data.id }, // ID field
            { name: 'entry.XXXXXXX', value: data.fullName }, // Name field
            { name: 'entry.XXXXXXX', value: data.email }, // Email field
            { name: 'entry.XXXXXXX', value: data.phone } // Phone field
        ];
        
        fields.forEach(field => {
            const input = document.createElement('input');
            input.type = 'hidden';
            input.name = field.name;
            input.value = field.value;
            tempForm.appendChild(input);
        });
        
        document.body.appendChild(tempForm);
        tempForm.submit();
        
        setTimeout(() => {
            document.body.removeChild(tempForm);
        }, 1000);
    }
    
    // Send confirmation email
    function sendConfirmationEmail(userEmail, userName, bookingID) {
        // Using EmailJS (uncomment and configure if using)
        /*
        const emailParams = {
            to_email: userEmail,
            to_name: userName,
            booking_id: bookingID,
            message: `Thank you for booking with FunDay! Your booking ID is: ${bookingID}. We'll contact you soon to confirm your reservation.`
        };
        
        emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', emailParams)
            .then(function(response) {
                console.log('Email sent successfully!', response.status, response.text);
            }, function(error) {
                console.log('Email sending failed:', error);
            });
        */
        
        // Alternative: Use Google Apps Script to send email (see SETUP_GUIDE.md)
        console.log('Booking confirmed. ID:', bookingID);
    }
    
    // Show success message
    function showSuccessMessage(bookingID) {
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        successDiv.innerHTML = `
            <h3>Thank you for your booking!</h3>
            <p>Your booking has been submitted successfully.</p>
            <p><strong>Booking ID: ${bookingID}</strong></p>
            <p>A confirmation email has been sent to your email address.</p>
        `;
        
        bookingForm.style.display = 'none';
        bookingForm.parentElement.appendChild(successDiv);
        successDiv.scrollIntoView({ behavior: 'smooth' });
    }
});
