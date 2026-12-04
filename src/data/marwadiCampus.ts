export interface CampusSchool {
  id: string;
  name: string;
  cluster: 'engineering' | 'management' | 'health';
  clusterLabel: string;
  programs: string[];
  summary: string;
  advisorPrompt: string;
}

export interface CampusLandmark {
  id: string;
  title: string;
  location: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  advisorPrompt: string;
}

export interface FeatureReadinessItem {
  id: number;
  feature: string;
  status: 'Completed' | 'Needs Firebase Setup';
  notes: string;
}

export const CAMPUS_HIGHLIGHTS = [
  { label: 'Accreditation', value: 'NAAC A+' },
  { label: 'Campus Area', value: '52 Acres' },
  { label: 'Faculties', value: '9 Schools' },
  { label: 'Location', value: 'Rajkot, Gujarat' },
];

export const CAMPUS_LANDMARKS: CampusLandmark[] = [
  {
    id: 'main-campus',
    title: 'Main Academic & Administrative Quadrangle',
    location: 'Rajkot–Morbi Highway · Gauridad',
    description:
      'Sandstone and glass academic blocks connected by shaded walkways, smart lecture halls, and central student commons.',
    imageSrc: '/src/assets/images/marwadi_campus_architecture_1795241830118.jpg',
    imageAlt: 'Marwadi University Rajkot sandstone and glass academic quadrangle with students walking along shaded courtyard',
    advisorPrompt: 'Give me an overview of the Marwadi University Rajkot campus location, transport routes, and daily campus facilities.',
  },
  {
    id: 'innovation-lab',
    title: 'Robotics, Embedded Systems & Engineering Labs',
    location: 'Faculty of Engineering & Technology',
    description:
      'Dedicated prototyping benches, instrumentation hardware, and project workspaces supporting undergraduate research and MU incubation initiatives.',
    imageSrc: '/src/assets/images/marwadi_innovation_lab_1795241829827.jpg',
    imageAlt: 'Students collaborating at workbenches inside the Marwadi University engineering and robotics laboratory',
    advisorPrompt: 'What research labs, engineering specializations, and project facilities are available for B.Tech students at Marwadi University?',
  },
  {
    id: 'central-library',
    title: 'Central Library & Digital Knowledge Atrium',
    location: 'Academic Block Core',
    description:
      'Multi-level quiet reading halls, reference collections, and digital journal access supporting coursework and exam preparation across all faculties.',
    imageSrc: '/src/assets/images/marwadi_central_library_1795241829565.jpg',
    imageAlt: 'Multi-level central university library atrium with timber bookshelves and study desks',
    advisorPrompt: 'Tell me about the Central Library facilities, study resources, and hostel amenities at Marwadi University Rajkot.',
  },
];

export const CAMPUS_SCHOOLS: CampusSchool[] = [
  {
    id: 'foet',
    name: 'Faculty of Engineering & Technology',
    cluster: 'engineering',
    clusterLabel: 'Engineering & IT',
    programs: ['B.Tech', 'M.Tech', 'Diploma'],
    summary:
      'Core and emerging disciplines including Computer Engineering, Information Technology, AI & Data Science, Mechanical, Civil, Electrical, Electronics & Communication, and Chemical Engineering.',
    advisorPrompt: 'Explain the B.Tech and Diploma engineering branches, admission criteria, and placement support at Marwadi University Rajkot.',
  },
  {
    id: 'fca',
    name: 'Faculty of Computer Applications',
    cluster: 'engineering',
    clusterLabel: 'Engineering & IT',
    programs: ['BCA', 'MCA', 'B.Sc. IT', 'M.Sc. IT'],
    summary:
      'Applied software engineering, cloud systems, full-stack web development, and database architecture tracks designed for computing careers.',
    advisorPrompt: 'What are the differences between BCA, B.Sc. IT, and MCA programs at Marwadi University Rajkot?',
  },
  {
    id: 'foms',
    name: 'Faculty of Management Studies',
    cluster: 'management',
    clusterLabel: 'Management & Law',
    programs: ['BBA', 'MBA', 'B.Com', 'M.Com'],
    summary:
      'Case-based business education covering Finance, Marketing, Human Resources, Analytics, and Entrepreneurship.',
    advisorPrompt: 'Tell me about MBA and BBA specializations, eligibility, and campus placements at Marwadi University.',
  },
  {
    id: 'fol',
    name: 'Faculty of Law',
    cluster: 'management',
    clusterLabel: 'Management & Law',
    programs: ['BA LL.B.', 'BBA LL.B.', 'LL.M.'],
    summary:
      'Integrated five-year legal studies and postgraduate law programs featuring moot court practice and legal aid clinics.',
    advisorPrompt: 'What integrated law programs and moot court facilities does Marwadi University Faculty of Law offer?',
  },
  {
    id: 'fop',
    name: 'Faculty of Pharmacy',
    cluster: 'health',
    clusterLabel: 'Health & Sciences',
    programs: ['B.Pharm', 'M.Pharm'],
    summary:
      'Pharmaceutical sciences, formulation labs, pharmacology, and quality assurance training aligned with industry standards.',
    advisorPrompt: 'Share admission and lab details for B.Pharm and M.Pharm at Marwadi University Rajkot.',
  },
  {
    id: 'fopt',
    name: 'Faculty of Physiotherapy & Nursing',
    cluster: 'health',
    clusterLabel: 'Health & Sciences',
    programs: ['BPT', 'MPT', 'B.Sc. Nursing'],
    summary:
      'Clinical rehabilitation sciences, anatomy laboratories, and supervised hospital training across Saurashtra healthcare partners.',
    advisorPrompt: 'How do clinical rotations and admissions work for Physiotherapy (BPT) and B.Sc. Nursing at Marwadi University?',
  },
  {
    id: 'fos',
    name: 'Faculty of Science & Agriculture',
    cluster: 'health',
    clusterLabel: 'Health & Sciences',
    programs: ['B.Sc.', 'M.Sc.', 'B.Sc. Hons. Agriculture'],
    summary:
      'Pure and applied sciences including Microbiology, Biotechnology, Chemistry, Physics, Mathematics, and Agricultural Sciences.',
    advisorPrompt: 'What B.Sc. and M.Sc. science and agriculture programs are offered at Marwadi University Rajkot?',
  },
];

export const QUICK_ADVISOR_PROMPTS = [
  'How do I apply for B.Tech or MCA admission at Marwadi University Rajkot?',
  'What hostel, dining, and Rajkot city bus transport facilities are on campus?',
  'Which scholarships or merit fee waivers are available for Gujarat and outstation students?',
  'Describe the placement training cell and key engineering recruiters at Marwadi University.',
];

export const FEATURE_READINESS_MATRIX: FeatureReadinessItem[] = [
  {
    id: 1,
    feature: 'Firebase Authentication (Student Registration & Login)',
    status: 'Needs Firebase Setup',
    notes: 'Requires enabling Firebase integration to provision Auth and app configuration.',
  },
  {
    id: 2,
    feature: 'Email Verification & Password Reset',
    status: 'Needs Firebase Setup',
    notes: 'Depends on Firebase Authentication email action templates and verified user tokens.',
  },
  {
    id: 3,
    feature: 'Cloud Firestore Database Integration',
    status: 'Needs Firebase Setup',
    notes: 'Requires provisioning a Firestore database instance via AI Studio Firebase setup.',
  },
  {
    id: 4,
    feature: 'Secure Student & Admin Roles',
    status: 'Needs Firebase Setup',
    notes: 'Enforced through Firestore user/admin role documents and security rules.',
  },
  {
    id: 5,
    feature: 'Student Dashboard',
    status: 'Needs Firebase Setup',
    notes: 'Requires authenticated student session and Firestore profile records.',
  },
  {
    id: 6,
    feature: 'Gemini AI-Powered College Chatbot',
    status: 'Completed',
    notes: 'Running live via server-side Express route (/api/chat) using @google/genai.',
  },
  {
    id: 7,
    feature: 'College FAQ Knowledge Base (Firestore-backed)',
    status: 'Needs Firebase Setup',
    notes: 'Dynamic editable FAQ entries require Cloud Firestore collection and admin rules.',
  },
  {
    id: 8,
    feature: 'Chat History Storage',
    status: 'Needs Firebase Setup',
    notes: 'Cross-session persistent threads require authenticated Firestore storage; in-memory session history works now.',
  },
  {
    id: 9,
    feature: 'Admin Dashboard',
    status: 'Needs Firebase Setup',
    notes: 'Role-gated FAQ management and student inquiry oversight require Firebase Auth + Firestore.',
  },
  {
    id: 10,
    feature: 'Firestore Security Rules & Backend Validation',
    status: 'Completed',
    notes: 'Server-side payload validation is active on /api/chat; Firestore rules await Firebase provisioning.',
  },
  {
    id: 11,
    feature: 'Responsive UI',
    status: 'Completed',
    notes: 'Desktop and mobile responsive layout built with Tailwind CSS v4.',
  },
  {
    id: 12,
    feature: 'Complete Testing & Error Fixing',
    status: 'Completed',
    notes: 'TypeScript checks, production Vite build, and live server API verification completed.',
  },
  {
    id: 13,
    feature: 'Marwadi University Rajkot College Views',
    status: 'Completed',
    notes: 'Campus quadrangle views, landmark highlights, and interactive faculty explorer integrated with AI advisor.',
  },
];
