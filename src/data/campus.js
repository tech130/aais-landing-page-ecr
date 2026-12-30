import { Award, FlaskConical, GraduationCap, Leaf, MapPinned, Sparkles, Theater, Trophy } from 'lucide-react';

/**
 * ECR location facts and copy that make this landing page location-specific.
 * Source: https://akshararbolschool.in/ (retrieved 16 Nov 2026).
 * Photo choices for this location live in ./campusImages.js.
 */

const mapsSearch = (query) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
const mapsEmbed = (query) => `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;

const MAP_QUERY = 'Akshar Arbol International School, Bethel Nagar North 9th Street, Injambakkam, Chennai 600115';

export const CAMPUS = {
  id: 'ecr',
  name: 'ECR',
  shortName: 'ECR',
  /** Heading above the footer map. */
  findUs: 'Find us @ECR',
  /** Value preselected in, and sent by, the admission form. */
  formValue: 'ECR',
  locality: 'Injambakkam, Chennai',
  grades: 'Toddler to Grade 12',
  address: 'Bethel Nagar North 9th Street, Injambakkam, Chennai\u00A0600115.',
  /** Campus line (contact section of the official site). */
  phone: { display: '+91 75500 33275', tel: '+917550033275' },
  /** ECR admissions line (top bar of the official site). */
  admissions: { display: '+91 75500 33275', tel: '+917550033275' },
  mapUrl: mapsSearch(MAP_QUERY),
  mapEmbedUrl: mapsEmbed(MAP_QUERY),
  pathways: 'IB PYP · Cambridge IGCSE · IB Diploma',
  since: '2018',
  sinceLabel: 'Established',
  description:
    'Located in Injambakkam, our K‑12 ECR school is a sanctuary of interactive learning. Designed to connect children with nature, it features sunlit spaces, caves, and open vistas, inaugurated in 2018.',
  highlights: [
    { label: 'Heritage Campus in the heart of the city', icon: Leaf },
    { label: '250-seat Performance Venue', icon: Theater },
    { label: 'MakerSpace & Science Labs', icon: FlaskConical },
    { label: 'Sports Facilities', icon: Trophy },
  ],
  /** Curriculum at this campus (official FAQ table). */
  curriculum: [
    { grades: 'Toddler to Grade 5', programme: 'IB Primary Years Programme (PYP)' },
    { grades: 'Grade 6 to Grade 10', programme: 'Cambridge Lower Secondary & IGCSE' },
    { grades: 'Grade 11 & 12', programme: 'IB Diploma Programme (DP)' },
  ],
  /** Senior School differs by location: IB DP at ECR, Cambridge AS & A at T. Nagar. */
  senior: {
    programme: 'IB Diploma Programme',
    points: ['IB Diploma Programme', 'Cambridge AS & A Levels', 'Career Counselling'],
    curriculum: 'IB Diploma Programme (DP)',
    note: 'Cambridge AS & A Levels are offered at our T. Nagar location.',
  },
};

export const SISTER_CAMPUS = {
  name: 'T. Nagar',
  address: '7/2, Chari St, T. Nagar, Chennai, Tamil Nadu 600017',
  phone: { display: '+91 73059 72752', tel: '+917305972752' },
  note: 'Where the AAIS story began in 2011. Toddler to Grade 12, with Cambridge AS & A in Grades 11 & 12.',
};

/** Official hero slider lines, with ECR context. */
export const HERO = {
  eyebrow: 'ECR · Injambakkam, Chennai',
  slides: [
    {
      id: 'joy',
      title: ['Where Learning', 'Meets'],
      accent: 'Joy',
      text: 'A nurturing space where children discover their potential.',
      cta: { label: 'Explore Academics', href: '#academics' },
    },
    {
      id: 'leaders',
      title: ['Shaping Future'],
      accent: 'Leaders',
      text: 'World-class education with global recognition.',
      cta: { label: 'Discover More', href: '#about' },
    },
    {
      id: 'journey',
      title: ['Begin Your Journey'],
      accent: 'Today',
      text: "Limited seats available. Secure your child's future now.",
      cta: { label: 'Apply Now', href: '#enquiry' },
    },
  ],
};

/** Verified highlights for this campus. */
export const HIGHLIGHTS = [
  { icon: GraduationCap, title: 'IB PYP', text: "Chennai's first IB PYP school, offering the programme from Toddler to Grade 5." },
  { icon: Award, title: 'Cambridge International', text: 'Cambridge Lower Secondary and IGCSE for Grades 6 to 10. Students continue through Grades 11 and 12 with the IB Diploma Programme.' },
  { icon: Sparkles, title: 'Toddler to Grade 12', text: 'A complete K‑12 school with 1:12 ratios in the Early School.' },
  { icon: MapPinned, title: 'Injambakkam, ECR', text: 'Sunlit spaces, caves and open vistas, inaugurated in 2018.' },
];
