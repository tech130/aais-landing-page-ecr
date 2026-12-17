const REEL_DETAILS = [
  {
    id: 'DcdrZBnRQbq',
    title: 'Sports beyond the classroom',
    thumbnail: '/images/reels/akshar-arbol-school-sports.jpg',
    tags: ['#aais', '#SportsInSchool', '#BeyondTheClassroom', '#HolisticEducation', '#fyp'],
  },
  {
    id: 'Ddlr3XDMJ8D',
    title: 'The campus design in the architect’s words',
    thumbnail: '/images/reels/akshar-arbol-campus-design.jpg',
    tags: [
      '#akshararbolinternationalschool',
      '#reggioemiliaapproach',
      '#schooldesign',
      '#greenarchitecture',
      '#fyp',
    ],
  },
  {
    id: 'DfUaE1DBtbr',
    title: 'The AAIS Path',
    thumbnail: '/images/reels/akshar-arbol-school-path-stages.jpg',
    tags: [
      '#akshararbolinternationalschool',
      '#holisticeducation',
      '#futurereadykids',
      '#admissionopen',
      '#fyp',
    ],
  },
  {
    id: 'DZ4vR2ss9VK',
    title: 'Sangamam 2026',
    thumbnail: '/images/reels/akshar-arbol-sangamam-fundraiser.jpg',
    tags: ['#akshararbolinternationalschool', '#aais', '#schoolstories', '#sangamam', '#learningjourney'],
  },
  {
    id: 'DTrkXgGk7KM',
    title: 'Parent voices',
    thumbnail: '/images/reels/akshar-arbol-parent-voices.jpg',
    tags: [
      '#ourschoolourstory',
      '#parentvoices',
      '#findingtherightfit',
      '#schoolthatfeelsright',
      '#beyondacademics',
    ],
  },
];

export const REELS = REEL_DETAILS.map((reel) => ({
  ...reel,
  url: `https://www.instagram.com/reel/${reel.id}/`,
  embedUrl: `https://www.instagram.com/reel/${reel.id}/embed`,
}));
