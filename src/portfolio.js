export const profile = {
  name: 'Tushar Verma',
  location: 'Hyderabad, India',
  email: 'tusharverma400@gmail.com',
  phone: '+91 91825 74094',
  github: 'https://github.com/Tusharv99',
  linkedin: 'https://www.linkedin.com/in/tushar-verma-061978233',
  resume: '/TusharResume.pdf',
}

export const projects = [
  {
    name: 'Mojito',
    category: 'Creative development',
    description: 'A cocktail site built around scroll-driven storytelling, layered imagery, and GSAP motion.',
    stack: ['React', 'GSAP', 'Tailwind CSS'],
    image: '/Mojito.png',
    imageWidth: 1896,
    imageHeight: 972,
    stage: '#35442d',
    imageAlt: 'Mojito cocktail site with bold lettering and a cocktail on a dark background',
    source: 'https://github.com/Tusharv99/Cocktail-GSAP-',
    live: 'https://gsap-cocktail.netlify.app/',
  },
  {
    name: 'Resto',
    category: 'Full-stack application',
    description: 'The customer-facing side of a restaurant platform, built with React and backed by a Node.js API.',
    stack: ['React', 'shadcn/ui', 'Context API', 'MongoDB', 'Node.js', 'Express'],
    image: '/Restu.png',
    imageWidth: 1898,
    imageHeight: 955,
    stage: '#4b4831',
    imageAlt: 'Customer-facing restaurant website',
    source: 'https://github.com/Tusharv99/RestuUser',
    live: 'https://restu-user.vercel.app/',
  },
  {
    name: 'Klimate',
    category: 'Frontend application',
    description: 'A responsive weather dashboard with current conditions and forecasts for searched cities.',
    stack: ['React', 'TypeScript', 'Redux', 'Weather API'],
    image: '/Klimate.png',
    imageWidth: 1900,
    imageHeight: 962,
    stage: '#293d43',
    imageAlt: 'Klimate weather dashboard with current conditions and forecast cards',
    source: 'https://github.com/Tusharv99/Klimate',
    live: 'https://klimate-three-mu.vercel.app/',
  },
  {
    name: 'Resto Admin',
    category: 'Operations dashboard',
    description: 'A dedicated admin interface for managing restaurant operations.',
    stack: ['React', 'shadcn/ui', 'Context API', 'MongoDB', 'Node.js', 'Express'],
    image: '/Admin.png',
    imageWidth: 1913,
    imageHeight: 974,
    stage: '#383d32',
    imageAlt: 'Restaurant administration dashboard',
    source: 'https://github.com/Tusharv99/RestuAdmin',
    live: 'https://restu-admin.vercel.app/',
  },
]

export const experience = [
  {
    company: 'Techmatic Systems India Pvt Ltd',
    role: 'Software Developer Intern',
    period: 'Mar – May 2025',
    details: [
      'Built separate React interfaces for restaurant customers and administrators.',
      'Fixed bugs and shipped feature updates in existing React projects.',
      'Built REST APIs with NestJS while working in an agile team.',
    ],
  },
  {
    company: 'LeafCraft, Hyderabad',
    role: 'Junior Developer',
    period: 'Sep – Dec 2024',
    details: [
      'Built responsive interfaces with React, TypeScript, Tailwind CSS, and shadcn/ui.',
      'Worked with GraphQL and Redux for data and state management.',
      'Added interactive 3D features with Three.js.',
    ],
  },
  {
    company: 'AIVarient, Hyderabad',
    role: 'Full Stack Developer Intern',
    period: 'Mar – Sep 2024',
    details: [
      'Built user and admin interfaces for employee management and e-commerce platforms.',
      'Implemented navigation and Redux state management.',
      'Integrated Spring Boot APIs with backend developers working in an MVC architecture.',
    ],
  },
]

export const education = [
  ['Lovely Professional University', 'MCA (pursuing)', 'Aug 2025 – Present'],
  ['ExcelR', 'Java Full Stack Development diploma', 'Sep 2023 – May 2024'],
  ['Osmania University', 'B.Sc. in Computer Science', 'Dec 2020 – May 2023'],
  ['Kendriya Vidyalaya', '12th MPC', 'May 2019'],
]

export const certificates = [
  { name: 'Java Full Stack Developer', issuer: 'ExcelR', image: '/JavaFull.png' },
  { name: 'Web Development Certification', issuer: 'Johns Hopkins University · Coursera', image: '/web.png' },
  { name: 'React Developer Certificate', issuer: 'Meta · Coursera', image: '/react.png' },
]

export const stack = [
  ['Frontend', ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'React Native', 'Tailwind CSS']],
  ['Backend', ['Node.js', 'Express', 'Java', 'Spring Boot', 'GraphQL']],
  ['Database', ['MongoDB', 'MySQL']],
]
