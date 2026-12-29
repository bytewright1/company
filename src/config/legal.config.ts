import { contactConfig } from './contact.config';
import { companyConfig } from './company.config';
export const legalConfig = { privacyEffectiveDate: 'To be reviewed before publication', termsEffectiveDate: 'To be reviewed before publication',
  organizationName: companyConfig.legalName, contactEmail: contactConfig.email,
  dataCollection: { contactForm: 'Email link only; no form data is stored by this website.', analytics: false, cookies: false },
  analyticsSettings: 'No analytics configured.', cookieSettings: 'No non-essential cookies configured.' } as const;
