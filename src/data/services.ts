export interface Service {
  id: string;
  category: 'Preventive' | 'Acute' | 'Pediatric';
  title: string;
  description: string;
  icon: string;
  expectation: string;
}

export const services: Service[] = [
  // Preventive
  {
    id: 'annual-physical',
    category: 'Preventive',
    title: 'Annual Physical Exams',
    description: 'Comprehensive health assessments and wellness screenings',
    icon: '🩺',
    expectation: 'A thorough 45-minute examination including vitals, lab work, and personalized health planning.'
  },
  {
    id: 'immunizations',
    category: 'Preventive',
    title: 'Immunizations & Vaccines',
    description: 'Stay protected with up-to-date vaccinations',
    icon: '💉',
    expectation: 'Quick visit for vaccines with minimal wait time. All major vaccines available on-site.'
  },
  {
    id: 'chronic-care',
    category: 'Preventive',
    title: 'Chronic Disease Management',
    description: 'Ongoing care for diabetes, hypertension, and more',
    icon: '📊',
    expectation: 'Regular monitoring with personalized treatment plans and lifestyle coaching.'
  },
  {
    id: 'preventive-screening',
    category: 'Preventive',
    title: 'Preventive Screenings',
    description: 'Early detection for cancer, heart disease, and more',
    icon: '🔍',
    expectation: 'Evidence-based screenings tailored to your age, gender, and risk factors.'
  },

  // Acute Care
  {
    id: 'urgent-care',
    category: 'Acute',
    title: 'Urgent Care',
    description: 'Same-day treatment for non-emergency conditions',
    icon: '⚡',
    expectation: 'Fast treatment for injuries, infections, and sudden illness. Most patients seen within 30 minutes.'
  },
  {
    id: 'respiratory',
    category: 'Acute',
    title: 'Respiratory Illnesses',
    description: 'Treatment for colds, flu, allergies, and asthma',
    icon: '🫁',
    expectation: 'Comprehensive evaluation with on-site testing and same-day prescriptions when needed.'
  },
  {
    id: 'minor-procedures',
    category: 'Acute',
    title: 'Minor Procedures',
    description: 'Stitches, wound care, and minor surgical procedures',
    icon: '🏥',
    expectation: 'In-office procedures performed with local anesthesia and minimal downtime.'
  },
  {
    id: 'lab-diagnostics',
    category: 'Acute',
    title: 'Lab & Diagnostics',
    description: 'On-site blood work, urinalysis, and rapid tests',
    icon: '🧪',
    expectation: 'Most results available within 24-48 hours. Urgent tests processed same-day.'
  },

  // Pediatric
  {
    id: 'well-child',
    category: 'Pediatric',
    title: 'Well-Child Visits',
    description: 'Developmental screenings and growth monitoring',
    icon: '👶',
    expectation: 'Age-appropriate checkups from newborn to 18 years, including growth tracking and development.'
  },
  {
    id: 'pediatric-sick',
    category: 'Pediatric',
    title: 'Pediatric Sick Visits',
    description: 'Treatment for childhood illnesses and injuries',
    icon: '🤒',
    expectation: 'Child-friendly environment with pediatric specialists. Same-day appointments available.'
  },
  {
    id: 'sports-physicals',
    category: 'Pediatric',
    title: 'Sports Physicals',
    description: 'Athletic clearance and injury prevention',
    icon: '⚽',
    expectation: 'Quick 20-minute exam meeting all school and league requirements.'
  },
  {
    id: 'behavioral-health',
    category: 'Pediatric',
    title: 'Behavioral Health',
    description: 'ADHD, anxiety, and developmental support',
    icon: '🧠',
    expectation: 'Compassionate care with screenings, counseling referrals, and medication management.'
  },
];
