import { PHOTOS } from './imageMapping';

/**
 * Photo chosen for each image slot of Design B – ECR.
 * `focal` is the CSS object-position that keeps the subject in frame.
 *
 * ┌───────────────────────────┬──────────────────────────────────────────────┐
 * │ Slot                      │ Photograph (campus)                          │
 * ├───────────────────────────┼──────────────────────────────────────────────┤
 * │ Hero slides               │ campus (ECR) · lab (ECR) · laptop (ECR)      │
 * │ Founder                   │ founder card                                 │
 * │ Stages of Excellence      │ ECR early years · play · assembly · library  │
 * │ AAIS Difference            │ writing · dining (ECR) · circle-time          │
 * │ Gallery                   │ laptop, lab, dining (ECR) · rope · football ·│
 * │                           │ laughing                                     │
 * │ Voices backdrop           │ laughing                                     │
 * │ Reel covers               │ football · rope · laughing · reading · micro │
 * │ Campus                    │ amphitheatre assembly                        │
 * └───────────────────────────┴──────────────────────────────────────────────┘
 */
export const IMAGES = {
  heroSlides: [
    {
      image: {
        publicPath: 'ECR Campus Photos/aais-school.jpg',
        width: 528,
        height: 336,
        alt: 'The brick exterior of Akshar Arbol International School’s ECR campus.',
      },
      focal: '50% 50%',
    },
    { image: PHOTOS.scienceLab, focal: '40% 32%' },
    { image: PHOTOS.studentLaptop, focal: '40% 32%' },
  ],
  founder: PHOTOS.founder,
  stages: {
    earlyYears: {
      image: {
        publicPath: 'ECR Campus Photos/toddler/IMG_20220720_101306.jpg',
        width: 4000,
        height: 3000,
        alt: 'Young children play together around colourful play equipment at the ECR campus.',
      },
      focal: '50% 50%',
    },
    primary: {
      image: {
        publicPath: 'ECR Campus Photos/toddler/Copy of A10A0771.jpg',
        width: 6720,
        height: 4480,
        alt: 'A young student in an orange uniform plays beside indoor playground equipment at the ECR campus.',
      },
      focal: '50% 35%',
    },
    secondary: {
      image: {
        publicPath: 'ECR Campus Photos/secondary/A10A0527.jpg',
        width: 6720,
        height: 4480,
        alt: 'Students gather for an event beneath the covered assembly area at the ECR campus.',
      },
      focal: '50% 50%',
    },
    senior: {
      image: {
        publicPath: 'ECR Campus Photos/senior/SAM_1900.JPG',
        width: 3872,
        height: 2592,
        alt: 'A senior student selects a book from the ECR campus library shelves.',
      },
      focal: '70% 40%',
    },
  },
  difference: {
    inquiry: { image: PHOTOS.studentWriting, focal: '62% 25%' },
    connections: { image: PHOTOS.diningHall, focal: '74% 40%' },
    relevance: { image: PHOTOS.circleTime, focal: '50% 45%' },
  },
  gallery: [
    { image: PHOTOS.studentLaptop, focal: '35% 40%', category: 'Learning' },
    { image: PHOTOS.ropeTunnel, focal: '45% 42%', category: 'Play & Sports' },
    { image: PHOTOS.diningHall, focal: '70% 50%', category: 'School Life' },
    { image: PHOTOS.studentsLaughing, focal: '55% 40%', category: 'School Life' },
    { image: PHOTOS.scienceLab, focal: '45% 40%', category: 'Learning' },
    { image: PHOTOS.studentFootball, focal: '50% 22%', category: 'Play & Sports' },
  ],
  voicesBackdrop: { image: PHOTOS.studentsLaughing, focal: '55% 40%' },
  reelCovers: [
    { image: PHOTOS.studentFootball, focal: '50% 30%' },
    { image: PHOTOS.ropeTunnel, focal: '45% 45%' },
    { image: PHOTOS.studentsLaughing, focal: '52% 40%' },
    { image: PHOTOS.studentReading, focal: '40% 40%' },
    { image: PHOTOS.studentMicroscope, focal: '62% 40%' },
  ],
  campus: { image: PHOTOS.studentsOnSteps, focal: '68% 48%' },
};
