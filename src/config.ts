// Shop details — change the phone number here to your real salesperson WhatsApp number
export const SHOP_CONFIG = {
  shopName: 'Sahoo Medicine Shop',
  tagline: 'Trusted Local Pharmacy • Genuine Medicines',
  // Format: country code + 10 digit number (no + or spaces), e.g. '919876543210'
  salespersonWhatsapp: '919876543210',
  salespersonPhoneDisplay: '+91 98765 43210',
  shopAddress: 'Main Market Road, Near City Hospital',
  openHours: '8:00 AM - 10:30 PM (Open All Days)',
  freeDeliveryAbove: 499,
  deliveryFee: 30,
}

// API settings — currently uses static data (useRealApi: false).
// When your backend API is ready, set useRealApi to true and update the URLs below.
export const API_CONFIG = {
  useRealApi: false,
  medicinesApiUrl: 'https://your-api-domain.com/api/medicines',
  categoriesApiUrl: 'https://your-api-domain.com/api/categories',
  doctorsApiUrl: 'https://your-api-domain.com/api/doctors',
}
