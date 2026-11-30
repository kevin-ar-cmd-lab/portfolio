// Central place for site-wide identity and contact details.
// Set NEXT_PUBLIC_CONTACT_EMAIL in Netlify (e.g. hello@yourdomain.dev) to switch
// the public email without touching code.
export const SITE = {
  name: 'Kevin Juma',
  brand: "Kevin's Digital Space",
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://kevinjuma.netlify.app',
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'otienokevino100090@gmail.com',
};
