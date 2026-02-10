export interface Provider {
  id: string;
  name: string;
  title: string;
  specialty: string;
  education: string[];
  certifications: string[];
  bio: string;
  experience: string;
  languages: string[];
  imageQuery: string;
}

export const providers: Provider[] = [
  {
    id: 'dr-sarah-chen',
    name: 'Dr. Sarah Chen, MD',
    title: 'Medical Director',
    specialty: 'Family Medicine',
    education: [
      'MD - Stanford University School of Medicine',
      'Residency - UCSF Family Medicine',
      'BS - UC Berkeley'
    ],
    certifications: [
      'Board Certified - American Board of Family Medicine',
      'Advanced Cardiac Life Support (ACLS)',
      'Pediatric Advanced Life Support (PALS)'
    ],
    bio: 'Dr. Chen is passionate about preventive care and building long-term relationships with patients. She believes in treating the whole person, not just symptoms, and takes time to understand each patient\'s unique health goals.',
    experience: '15+ years in family medicine with special interest in women\'s health and chronic disease management',
    languages: ['English', 'Mandarin', 'Cantonese'],
    imageQuery: 'asian female doctor'
  },
  {
    id: 'dr-michael-rodriguez',
    name: 'Dr. Michael Rodriguez, DO',
    title: 'Senior Physician',
    specialty: 'Internal Medicine & Pediatrics',
    education: [
      'DO - Western University of Health Sciences',
      'Combined Med-Peds Residency - UCLA',
      'BA - University of Southern California'
    ],
    certifications: [
      'Board Certified - American Board of Internal Medicine',
      'Board Certified - American Board of Pediatrics',
      'Sports Medicine Certificate'
    ],
    bio: 'Dr. Rodriguez provides comprehensive care for patients of all ages. His dual certification allows him to care for entire families, from newborns to seniors, with expertise in both pediatric and adult medicine.',
    experience: '12+ years treating patients across the lifespan, with special focus on adolescent medicine and sports injuries',
    languages: ['English', 'Spanish'],
    imageQuery: 'hispanic male doctor'
  },
  {
    id: 'dr-emily-thompson',
    name: 'Dr. Emily Thompson, MD',
    title: 'Pediatric Specialist',
    specialty: 'Pediatrics',
    education: [
      'MD - Johns Hopkins School of Medicine',
      'Pediatric Residency - Boston Children\'s Hospital',
      'BA - Harvard University'
    ],
    certifications: [
      'Board Certified - American Board of Pediatrics',
      'Developmental-Behavioral Pediatrics Certificate',
      'Lactation Consultant (IBCLC)'
    ],
    bio: 'Dr. Thompson is dedicated to supporting families through every stage of childhood. She has a special interest in developmental pediatrics and provides compassionate care for children with behavioral and learning differences.',
    experience: '10+ years in pediatrics with expertise in newborn care, ADHD, and autism spectrum disorders',
    languages: ['English', 'French'],
    imageQuery: 'caucasian female pediatrician'
  },
  {
    id: 'dr-james-okonkwo',
    name: 'Dr. James Okonkwo, MD',
    title: 'Urgent Care Physician',
    specialty: 'Emergency Medicine',
    education: [
      'MD - Howard University College of Medicine',
      'Emergency Medicine Residency - Massachusetts General Hospital',
      'BS - Morehouse College'
    ],
    certifications: [
      'Board Certified - American Board of Emergency Medicine',
      'Advanced Trauma Life Support (ATLS)',
      'Ultrasound Certification'
    ],
    bio: 'Dr. Okonkwo brings emergency medicine expertise to our urgent care services. He excels at quickly diagnosing and treating acute conditions, from minor injuries to serious infections, with efficiency and compassion.',
    experience: '8+ years in emergency and urgent care settings, skilled in minor procedures and point-of-care diagnostics',
    languages: ['English', 'Igbo'],
    imageQuery: 'african male doctor'
  }
];
