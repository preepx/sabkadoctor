export const locations = [
  { id: 'all', name: 'All Locations / Branches' },
  { id: 'delhi-south', name: 'South Delhi - Greater Kailash Clinic', city: 'New Delhi', address: 'B-42, GK-1 Enclave, New Delhi - 110048' },
  { id: 'delhi-cp', name: 'Central Delhi - Connaught Place Clinic', city: 'New Delhi', address: '12 Regal Building, CP, New Delhi - 110001' },
  { id: 'mumbai-bandra', name: 'Mumbai - Bandra West Medical Hub', city: 'Mumbai', address: 'Hill Road, Opp. St. Joseph, Bandra (W), Mumbai - 400050' },
  { id: 'mumbai-andheri', name: 'Mumbai - Andheri East Super Speciality', city: 'Mumbai', address: 'Chakala Road, Andheri (E), Mumbai - 400069' },
  { id: 'bangalore-koramangala', name: 'Bengaluru - Koramangala Health Campus', city: 'Bengaluru', address: '80 Feet Road, 4th Block, Koramangala, Bengaluru - 560034' },
  { id: 'bangalore-indiranagar', name: 'Bengaluru - Indiranagar Care Center', city: 'Bengaluru', address: '100 Feet Road, Indiranagar, Bengaluru - 560038' },
  { id: 'pune-kalyani', name: 'Pune - Kalyani Nagar Clinic', city: 'Pune', address: 'Central Avenue, Kalyani Nagar, Pune - 411006' },
  { id: 'hyderabad-banjara', name: 'Hyderabad - Banjara Hills Hospital', city: 'Hyderabad', address: 'Road No. 2, Banjara Hills, Hyderabad - 500034' },
];

export const healthSpecialties = [
  { 
    id: 'all', 
    name: 'All Health Specialties', 
    symptomSummary: 'General health, checkups and consultation' 
  },
  { 
    id: 'general-physician', 
    name: 'General Physician & Internal Medicine', 
    symptomSummary: 'Fever, Cough, Cold, Fatigue, Diabetes, Blood Pressure, Viral infections' 
  },
  { 
    id: 'cardiology', 
    name: 'Cardiology (Heart Health)', 
    symptomSummary: 'Chest pain, High BP, Breathlessness, Heart palpitations, Cholesterol' 
  },
  { 
    id: 'neurology', 
    name: 'Neurology (Brain & Nerves)', 
    symptomSummary: 'Migraine, Severe Headache, Dizziness, Numbness, Seizures, Memory loss' 
  },
  { 
    id: 'orthopedics', 
    name: 'Orthopedics (Bones & Joints)', 
    symptomSummary: 'Joint pain, Back & Neck pain, Arthritis, Fractures, Sports injuries' 
  },
  { 
    id: 'dermatology', 
    name: 'Dermatology (Skin & Hair)', 
    symptomSummary: 'Acne, Skin rashes, Eczema, Hair fall, Allergies, Fungal infections' 
  },
  { 
    id: 'pediatrics', 
    name: 'Pediatrics (Child Healthcare)', 
    symptomSummary: 'Child fever, Growth monitoring, Vaccinations, Newborn care, Nutrition' 
  },
  { 
    id: 'gynecology', 
    name: 'Gynecology & Maternity', 
    symptomSummary: 'Pregnancy care, Menstrual irregularities, PCOD/PCOS, Hormonal check' 
  },
  { 
    id: 'dental', 
    name: 'Dental Care & Surgery', 
    symptomSummary: 'Toothache, Cavities, Root Canal, Bleeding gums, Teeth alignment' 
  },
];

export const doctorsList = [
  {
    id: 'doc-1',
    name: 'Dr. Sohel Islam',
    qualification: 'MBBS, MD (General Medicine), FICP',
    specialtyId: 'general-physician',
    specialtyName: 'Chief Physician & Diagnostics',
    experience: '14+ Years Exp',
    rating: 4.9,
    reviewsCount: 340,
    fee: '₹800',
    locationId: 'delhi-south',
    clinicName: 'South Delhi - Greater Kailash Clinic',
    city: 'New Delhi',
    img: '/appointment-assets/Full-width doctor portrait.png',
    about: 'Senior consultant specializing in complex viral illnesses, chronic metabolic disorders, diabetes management, and preventive health screenings.',
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    slots: {
      morning: ['09:00 AM', '09:30 AM', '10:15 AM', '11:00 AM', '11:45 AM'],
      afternoon: ['01:30 PM', '02:15 PM', '03:00 PM', '03:45 PM'],
      evening: ['05:00 PM', '05:45 PM', '06:30 PM', '07:15 PM'],
    }
  },
  {
    id: 'doc-2',
    name: 'Dr. Tanvir Alam',
    qualification: 'MBBS, MS (Orthopedics), MCh (Joint Replacement)',
    specialtyId: 'orthopedics',
    specialtyName: 'Senior Orthopedic & Spine Surgeon',
    experience: '16+ Years Exp',
    rating: 4.95,
    reviewsCount: 420,
    fee: '₹1,000',
    locationId: 'mumbai-bandra',
    clinicName: 'Mumbai - Bandra West Medical Hub',
    city: 'Mumbai',
    img: '/appointment-assets/Full-width doctor portrait (1).png',
    about: 'Renowned joint replacement specialist performing robotic knee and hip surgeries, ligament repair, and advanced spinal care.',
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    slots: {
      morning: ['09:30 AM', '10:00 AM', '10:45 AM', '11:30 AM'],
      afternoon: ['02:00 PM', '02:45 PM', '03:30 PM'],
      evening: ['05:30 PM', '06:15 PM', '07:00 PM', '07:45 PM'],
    }
  },
  {
    id: 'doc-3',
    name: 'Dr. Nafisa Rahman',
    qualification: 'MBBS, MD (Pediatrics), Fellowship in Neonatology',
    specialtyId: 'pediatrics',
    specialtyName: 'Senior Pediatrician & Child Specialist',
    experience: '11+ Years Exp',
    rating: 4.88,
    reviewsCount: 295,
    fee: '₹750',
    locationId: 'bangalore-koramangala',
    clinicName: 'Bengaluru - Koramangala Health Campus',
    city: 'Bengaluru',
    img: '/appointment-assets/Full-width doctor portrait (2).png',
    about: 'Dedicated pediatrician with deep expertise in neonatal intensive care, pediatric immunization schedules, allergy treatments, and child developmental milestones.',
    availableDays: ['Mon', 'Wed', 'Thu', 'Fri', 'Sat'],
    slots: {
      morning: ['09:00 AM', '10:00 AM', '11:00 AM', '11:30 AM'],
      afternoon: ['01:00 PM', '02:00 PM', '03:30 PM'],
      evening: ['05:00 PM', '06:00 PM', '07:00 PM'],
    }
  },
  {
    id: 'doc-4',
    name: 'Dr. Robert Harrison',
    qualification: 'MBBS, MD, DM (Cardiology), FACC (USA)',
    specialtyId: 'cardiology',
    specialtyName: 'Head of Interventional Cardiology',
    experience: '20+ Years Exp',
    rating: 4.98,
    reviewsCount: 680,
    fee: '₹1,500',
    locationId: 'delhi-cp',
    clinicName: 'Central Delhi - Connaught Place Clinic',
    city: 'New Delhi',
    img: '/assets/img/about-2-author.jpg',
    about: 'Pioneering cardiologist with over 5,000 successful cardiac interventions, pacemaker implants, angioplasties, and heart failure management treatments.',
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    slots: {
      morning: ['10:00 AM', '10:45 AM', '11:30 AM', '12:15 PM'],
      afternoon: ['02:30 PM', '03:15 PM', '04:00 PM'],
      evening: ['06:00 PM', '06:45 PM', '07:30 PM'],
    }
  },
  {
    id: 'doc-5',
    name: 'Dr. Kathryn Murphy',
    qualification: 'MBBS, MD (Dermatology, Venereology & Leprosy)',
    specialtyId: 'dermatology',
    specialtyName: 'Consultant Dermatologist & Cosmetologist',
    experience: '12+ Years Exp',
    rating: 4.92,
    reviewsCount: 310,
    fee: '₹900',
    locationId: 'mumbai-andheri',
    clinicName: 'Mumbai - Andheri East Super Speciality',
    city: 'Mumbai',
    img: '/assets/img/reviewer-1.jpg',
    about: 'Specialist in clinical dermatology, laser skin therapies, acne scar treatment, anti-aging solutions, and hair restoration therapies.',
    availableDays: ['Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    slots: {
      morning: ['09:30 AM', '10:15 AM', '11:00 AM'],
      afternoon: ['01:30 PM', '02:15 PM', '03:00 PM', '03:45 PM'],
      evening: ['05:15 PM', '06:00 PM', '06:45 PM', '07:30 PM'],
    }
  },
  {
    id: 'doc-6',
    name: 'Dr. Wade Warren',
    qualification: 'MBBS, MD, DM (Neurology), FINR',
    specialtyId: 'neurology',
    specialtyName: 'Senior Neuro Physician',
    experience: '18+ Years Exp',
    rating: 4.94,
    reviewsCount: 450,
    fee: '₹1,200',
    locationId: 'bangalore-indiranagar',
    clinicName: 'Bengaluru - Indiranagar Care Center',
    city: 'Bengaluru',
    img: '/assets/img/reviewer-2.jpg',
    about: 'Expert neurologist specialized in migraine management, stroke rehabilitation, Parkinson’s disease, peripheral neuropathy, and neuromuscular disorders.',
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Sat'],
    slots: {
      morning: ['10:00 AM', '10:45 AM', '11:30 AM'],
      afternoon: ['02:00 PM', '02:45 PM', '03:30 PM'],
      evening: ['05:30 PM', '06:15 PM', '07:00 PM'],
    }
  },
  {
    id: 'doc-7',
    name: 'Dr. Eleanor Pena',
    qualification: 'MBBS, MS (Obstetrics & Gynecology), FMAS',
    specialtyId: 'gynecology',
    specialtyName: 'Senior Gynecologist & Fertility Specialist',
    experience: '15+ Years Exp',
    rating: 4.96,
    reviewsCount: 512,
    fee: '₹1,000',
    locationId: 'pune-kalyani',
    clinicName: 'Pune - Kalyani Nagar Clinic',
    city: 'Pune',
    img: '/assets/img/reviewer-3.jpg',
    about: 'Trusted women’s health expert focusing on high-risk pregnancy management, painless deliveries, laparoscopy, and PCOS/hormonal wellness.',
    availableDays: ['Mon', 'Tue', 'Wed', 'Fri', 'Sat'],
    slots: {
      morning: ['09:00 AM', '09:45 AM', '10:30 AM', '11:15 AM'],
      afternoon: ['01:45 PM', '02:30 PM', '03:15 PM'],
      evening: ['05:00 PM', '05:45 PM', '06:30 PM', '07:15 PM'],
    }
  },
  {
    id: 'doc-8',
    name: 'Dr. Arvind Mehra',
    qualification: 'BDS, MDS (Prosthodontics & Implantology)',
    specialtyId: 'dental',
    specialtyName: 'Chief Dental Surgeon & Implantologist',
    experience: '13+ Years Exp',
    rating: 4.89,
    reviewsCount: 280,
    fee: '₹600',
    locationId: 'hyderabad-banjara',
    clinicName: 'Hyderabad - Banjara Hills Hospital',
    city: 'Hyderabad',
    img: '/appointment-assets/Full-width doctor portrait.png',
    about: 'Comprehensive dental surgeon offering advanced dental implants, laser root canal treatments, cosmetic smile design, and invisible aligners.',
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    slots: {
      morning: ['09:30 AM', '10:15 AM', '11:00 AM', '11:45 AM'],
      afternoon: ['02:00 PM', '02:45 PM', '03:30 PM'],
      evening: ['05:30 PM', '06:15 PM', '07:00 PM'],
    }
  }
];
