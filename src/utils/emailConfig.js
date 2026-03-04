/**
 * EmailJS Configuration for A Deja Vu Experience
 * ================================================
 * Setup steps (one-time, ~5 minutes):
 *
 * 1. Go to https://www.emailjs.com and create a free account
 * 2. Click "Add New Service" → choose Gmail (or any email provider)
 *    - Connect the email address where Adayshia wants notifications sent
 * 3. Click "Email Templates" → Create New Template
 *    - Template A (stylistTemplateId): Adayshia's notification with all form details
 *    - Template B (clientTemplateId): Confirmation copy sent to the client
 * 4. Click your account name (top right) → "API Keys" → copy your Public Key
 * 5. Replace the placeholder strings below with your real values
 *
 * Free plan: 200 emails/month. Upgrade at emailjs.com if needed.
 */

export const EMAIL_CONFIG = {
    // From your EmailJS dashboard → Account → API Keys
    publicKey: 'YOUR_EMAILJS_PUBLIC_KEY',

    // From Email Services tab (e.g. 'service_xxxxxxx')
    serviceId: 'YOUR_EMAILJS_SERVICE_ID',

    // Template sent to Adayshia with all client + service details
    stylistTemplateId: 'YOUR_STYLIST_TEMPLATE_ID',

    // Confirmation copy sent to the client (if they check "Send me a copy")
    clientTemplateId: 'YOUR_CLIENT_CONFIRM_TEMPLATE_ID',

    // Adayshia's notification email — update this to her real email
    stylistEmail: 'adayshia@adejavuexperience.com'
};

/**
 * Loads the EmailJS SDK dynamically (only once per page session)
 */
export function loadEmailJS() {
    return new Promise((resolve, reject) => {
        if (window.emailjs) {
            resolve(window.emailjs);
            return;
        }
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js';
        script.onload = () => {
            window.emailjs.init({ publicKey: EMAIL_CONFIG.publicKey });
            resolve(window.emailjs);
        };
        script.onerror = reject;
        document.head.appendChild(script);
    });
}

/**
 * Send the service intake form email to Adayshia + optional CC to client
 * @param {Object} formData - all form field values
 * @returns {Promise}
 */
export async function sendServiceInquiry(formData) {
    const ejs = await loadEmailJS();

    // Stylist notification email
    const stylistParams = {
        to_email: EMAIL_CONFIG.stylistEmail,
        service_name: formData.serviceName,
        category_name: formData.categoryName,
        client_first: formData.firstName,
        client_last: formData.lastName,
        client_email: formData.email,
        client_phone: formData.phone || 'Not provided',
        desired_look: formData.desiredLook || 'Not specified',
        inspo_links: formData.inspoLinks || 'None provided',
        addons: formData.addons?.join(', ') || 'None selected',
        payment_method: formData.paymentMethod || 'Not specified',
        referral_source: formData.referralSource || 'Not specified',
        submission_date: new Date().toLocaleDateString('en-US', {
            weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
            hour: '2-digit', minute: '2-digit'
        }),
        has_photos: formData.photoCount > 0
            ? `${formData.photoCount} photo(s) attached`
            : 'No photos uploaded',
        photo_data: formData.photoData || ''
    };

    await ejs.send(EMAIL_CONFIG.serviceId, EMAIL_CONFIG.stylistTemplateId, stylistParams);

    // Client confirmation copy (if requested)
    if (formData.sendCopy && formData.email) {
        const clientParams = {
            to_email: formData.email,
            client_first: formData.firstName,
            service_name: formData.serviceName,
            category_name: formData.categoryName,
            desired_look: formData.desiredLook || 'Not specified',
            addons: formData.addons?.join(', ') || 'None selected',
            payment_method: formData.paymentMethod || 'Not specified',
            instagram_url: 'https://www.instagram.com/adejavuexperience/',
            booking_url: 'https://adejavuexperience.as.me/schedule/7d7c90a0'
        };
        await ejs.send(EMAIL_CONFIG.serviceId, EMAIL_CONFIG.clientTemplateId, clientParams);
    }
}
