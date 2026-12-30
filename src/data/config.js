/* Re-exports single source of truth from src/lib/constants.js to prevent drift */
export {
  SITE,
  WHATSAPP_NUMBER,
  PHONE_NUMBER,
  EMAIL,
  OFFICE_ADDRESS,
  WORKING_HOURS,
  WEBSITE,
  getWhatsAppLink,
  formatINR,
  calculateGST,
} from '../lib/constants';
