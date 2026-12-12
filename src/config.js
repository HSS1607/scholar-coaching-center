const env = import.meta.env;

const digitsOnly = (value = '') => String(value).replace(/\D/g, '');
const trim = (value = '') => String(value).trim();

const phoneDisplay = trim(env.VITE_PHONE_DISPLAY || '');
const phoneNumber = digitsOnly(env.VITE_PHONE_NUMBER || phoneDisplay);
const whatsappNumber = digitsOnly(env.VITE_WHATSAPP_NUMBER || '');
const address = trim(env.VITE_CENTER_ADDRESS || '');
const mapsUrl = trim(env.VITE_MAPS_URL || '') || (
  address
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
    : ''
);
const whatsappMessage = trim(env.VITE_WHATSAPP_MESSAGE || '') ||
  'Hello, I would like to enquire about classes at Scholar Coaching Center.';

export const siteConfig = {
  name: 'Scholar Coaching Center',
  shortName: 'Scholar',
  tagline: 'Learn boldly. Grow with confidence.',
  description:
    'A welcoming place for school learning, focused Science and Mathematics, and Vedic Mathematics.',

  // Public contact details. Set these in .env for local development or in
  // GitHub Actions Variables for a deployed GitHub Pages build.
  phoneNumber,
  phoneDisplay,
  phoneHref: phoneNumber ? `tel:+${phoneNumber}` : '',
  whatsappNumber,
  whatsappDisplay: trim(env.VITE_WHATSAPP_DISPLAY || 'Chat with Scholar Coaching Center'),
  whatsappMessage,
  whatsappHref: whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`
    : '',
  address,
  mapsUrl,
  enquiryEmail: trim(env.VITE_ENQUIRY_EMAIL || ''),
  formspreeEndpoint: trim(env.VITE_FORMSPREE_ENDPOINT || ''),
};

export const hasPhone = Boolean(siteConfig.phoneNumber);
export const hasWhatsApp = Boolean(siteConfig.whatsappNumber);
export const hasAddress = Boolean(siteConfig.address);
