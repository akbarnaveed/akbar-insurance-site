// Contact links used across the site. Edit this one file to change them.
export const PHONE_DISPLAY = '437-771-6815';
export const PHONE_TEL = 'tel:+14377716815';
export const WHATSAPP_NUMBER = '14377716815';
export const WHATSAPP_MESSAGE = "Hi Akbar, I'd like a free insurance quote.";

// Your Facebook Page username, the part after facebook.com/ (for example 'AkbarInsuranceBroker').
// Leave it empty to hide the Facebook and Messenger buttons.
export const FACEBOOK_PAGE_USERNAME = '';

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
export const FACEBOOK_PAGE_URL = FACEBOOK_PAGE_USERNAME ? `https://www.facebook.com/${FACEBOOK_PAGE_USERNAME}` : '';
export const MESSENGER_URL = FACEBOOK_PAGE_USERNAME ? `https://m.me/${FACEBOOK_PAGE_USERNAME}` : '';
