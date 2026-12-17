/**
 * School-wide facts shared by every AAIS landing page.
 * Source: https://akshararbolschool.in/ (retrieved 16 Nov 2026).
 * Campus-specific details live in ./campus.js.
 */

export const SCHOOL = {
  name: 'Akshar Arbol International School',
  shortName: 'AAIS',
  summary:
    'Akshar Arbol International School is dedicated to nurturing unique potential in every child through a holistic and future‑ready curriculum.',
  email: 'admissions@akshararbol.edu.in',
};

/** The only WhatsApp link published on the official site (CONFIRM it serves both campuses). */
export const WHATSAPP = {
  display: '+91 75500 33275',
  url: 'https://wa.me/917550033275',
};

export const INSTAGRAM = {
  handle: '@akshararbol',
  url: 'https://www.instagram.com/akshararbol/',
};

export const DOCUMENTS = {
  admissionGuide: 'https://www.akshararbol.edu.in/wp-content/uploads/2025/12/Admissions-Guide-6.12.pdf',
  brochure: 'https://www.akshararbol.edu.in/wp-content/uploads/2021/12/AKSHAR-ARBOL-INTERNATIONAL-SCHOOL-brochure.pdf',
};

/** Official school film embedded on the current site. */
export const SCHOOL_FILM = {
  youtubeId: 'iTnC2jiGrEo',
  title: 'What Akshar Arbol believes in',
};

export const NAV_LINKS = [
  { id: 'top', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'academics', label: 'Academics' },
  { id: 'life', label: 'Life at AAIS' },
  { id: 'campus', label: 'Location' },
  { id: 'admissions', label: 'Admissions' },
  { id: 'contact', label: 'Contact' },
];

export const FOOTER_LINKS = {
  explore: [
    { href: '#about', label: 'Know AAIS' },
    { href: '#core', label: 'The AAIS Core' },
    { href: '#life', label: 'Life at AAIS' },
    { href: '#voices', label: 'Voices of AAIS' },
    { href: '#campus', label: 'Our Location' },
    { href: '#faq', label: 'FAQs' },
  ],
  academics: [
    { href: '#academics', label: 'Early School' },
    { href: '#academics', label: 'Primary School' },
    { href: '#academics', label: 'Secondary School' },
    { href: '#academics', label: 'Senior School' },
    { href: '#admissions', label: 'Admission Procedure' },
  ],
};
