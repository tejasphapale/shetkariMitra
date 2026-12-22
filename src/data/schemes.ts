import type { Scheme } from '../types';

export const schemes: Scheme[] = [
  {
    id: 'pm-kisan',
    name: 'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)',
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    description:
      'Income support of ₹6,000 per year paid in three equal instalments to eligible landholding farmer families.',
    descriptionMr:
      'पात्र शेतकरी कुटुंबांना वर्षाला ₹६,००० ची उत्पन्न पाठवणी तीन हप्त्यांत दिली जाते.',
    eligibility: [
      'Small and marginal landholding farmer families',
      'Land records as per state land revenue records',
      'Aadhaar-linked bank account required',
    ],
    benefits: [
      'Direct income support of ₹6,000/year',
      'Three instalments of ₹2,000 each',
      'DBT directly to farmer bank accounts',
    ],
    documents: ['Aadhaar card', 'Land records (7/12 extract)', 'Bank account details', 'Citizenship proof'],
    website: 'https://pmkisan.gov.in',
    category: 'income',
  },
  {
    id: 'pmfby',
    name: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    description:
      'Crop insurance scheme providing financial support to farmers in case of crop failure due to natural calamities, pests or diseases.',
    descriptionMr:
      'नैसर्गिक आपत्ती, कीड किंवा रोगामुळे पिक नष्ट झाल्यास शेतकऱ्यांना आर्थिक मदत देणारी पीक विमा योजना.',
    eligibility: [
      'All farmers growing notified crops',
      'Both loanee and non-loanee farmers covered',
      'Enrollment before sowing / within notified dates',
    ],
    benefits: [
      'Low premium: farmer pays 2% (kharif), 1.5% (rabi), 5% (commercial)',
      'Covers yield loss, prevented sowing, post-harvest loss',
      'Use of modern technology like remote sensing & drones',
    ],
    documents: ['Aadhaar card', 'Land records', 'Sowing certificate / sale receipt', 'Bank details'],
    website: 'https://pmfby.gov.in',
    category: 'insurance',
  },
  {
    id: 'kcc',
    name: 'Kisan Credit Card (KCC)',
    ministry: 'Ministry of Finance / NABARD',
    description:
      'Provides short-term credit to farmers at concessional interest rates for crop production and allied activities.',
    descriptionMr:
      'शेतकऱ्यांना पीक उत्पादन व संबंधित कामांसाठी कमी व्याजाने अल्पमुदतीचे कर्ज देणारी योजना.',
    eligibility: [
      'Individual farmers, SHGs, JLGs, FPOs',
      'Tenant farmers, share croppers & farm labourers',
      'Age 18-75 with repaying capacity',
    ],
    benefits: [
      'Credit up to ₹3 lakh at 4% interest (with 3% prompt repayment incentive)',
      'Simplified application through banks',
      'Flexible repayment after harvest',
    ],
    documents: ['Identity & address proof', 'Land records / tenancy proof', 'Passport photo', 'Bank account'],
    website: 'https://www.nabard.org',
    category: 'credit',
  },
  {
    id: 'shc',
    name: 'Soil Health Card Scheme',
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    description:
      'Provides farmers with soil health cards showing nutrient status and fertilizer recommendations for their fields.',
    descriptionMr:
      'शेतकऱ्यांना त्यांच्या शेताच्या मातीतील अन्नद्रव्यांची स्थिती व खतांचे शिफारसी देणारे माती आरोग्य कार्ड.',
    eligibility: [
      'All farmers are eligible',
      'Soil samples collected from farmer fields',
      'One card per 2-3 hectare plot',
    ],
    benefits: [
      'Free soil testing every 3 years',
      'Crop-wise fertilizer recommendations',
      'Helps reduce input cost & improve soil health',
    ],
    documents: ['Aadhaar card', 'Land records', 'Passport photo'],
    website: 'https://soilhealth.dac.gov.in',
    category: 'soil',
  },
  {
    id: 'pmksy',
    name: 'PM Krishi Sinchayee Yojana (PMKSY)',
    ministry: 'Ministry of Jal Shakti',
    description:
      'Expands irrigation coverage and improves water use efficiency through micro-irrigation, watershed development and repair of water bodies.',
    descriptionMr:
      'सूक्ष्म सिंचाई, वॉटरशेड विकास व जलाशय दुरुस्तीसारख्या माध्यमातून सिंचाई क्षेत्र वाढवणारी योजना.',
    eligibility: [
      'All farmers including small & marginal',
      'Individual and group irrigation projects',
      'Watershed development projects',
    ],
    benefits: [
      'Subsidy on drip & sprinkler irrigation (55-90% depending on category)',
      'Improved water productivity',
      'Har Khet Ko Pani component for assured irrigation',
    ],
    documents: ['Land records', 'Aadhaar', 'Bank details', 'Project proposal (for groups)'],
    website: 'https://pmksy.gov.in',
    category: 'infrastructure',
  },
];
