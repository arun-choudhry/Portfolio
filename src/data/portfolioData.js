export const profile = {
  name: 'Arun Choudhry',
  role: 'Java + React Full Stack Developer',
  headline: 'Building dependable Java backends and responsive React applications.',
  intro:
    'Computer Science graduate (B.Tech, 2024) currently pursuing CDAC Advanced Computing. I build full-stack web applications with Java, Spring Boot, REST APIs, relational databases, and React.',
  availability: 'Open to full-stack & Java developer roles',
  mobile: '9926530505',
  email: 'arun.choudhry.212@gmail.com',
  github: 'https://github.com/arun-choudhry',
  githubHandle: 'arun-choudhry',
  linkedin: 'https://www.linkedin.com/in/arun-choudhry-4b27a6313/',
  siteUrl: 'https://arun-choudhry.vercel.app/',
  resumeUrl: '/resume.pdf',
  resumeFilename: 'Arun-Choudhry-Resume.pdf',
  avatarUrl: '/arun-choudhry-avatar.webp',
  portraitUrl: '/arun-choudhry.webp',
};

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const skillCategories = [
  {
    id: 'programming',
    number: '01',
    title: 'Programming',
    summary: 'Core languages used across backend services and frontend apps.',
    items: ['Java', 'JavaScript', 'SQL'],
  },
  {
    id: 'backend',
    number: '02',
    title: 'Backend & APIs',
    summary: 'Server-side web apps, MVC architecture, ORM persistence, and REST APIs.',
    items: ['Spring Boot', 'Spring MVC', 'Hibernate ORM', 'JDBC', 'Servlets & JSP', 'REST APIs', 'Node.js', 'Express.js'],
  },
  {
    id: 'frontend',
    number: '03',
    title: 'Frontend',
    summary: 'Accessible, responsive interfaces built with component-driven React.',
    items: ['React', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'Vite'],
  },
  {
    id: 'database',
    number: '04',
    title: 'Databases & Cloud',
    summary: 'Relational schemas, document stores, and cloud hosting integrations.',
    items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Turso (libSQL)', 'Firebase Hosting', 'Cloudinary'],
  },
  {
    id: 'tools',
    number: '05',
    title: 'Tools & Testing',
    summary: 'Version control, build tooling, containerization, and testing.',
    items: ['Git', 'GitHub', 'Maven', 'Docker', 'Apache Tomcat', 'Postman', 'JUnit 5', 'Vitest', 'Playwright'],
  },
];

export const featuredProject = {
  id: 'socialpulse',
  number: '01',
  title: 'SocialPulse',
  category: 'Full-Stack Social Platform',
  year: '2026',
  featured: true,
  liveUrl: 'https://mysocialpulse.web.app/',
  repoUrl: 'https://github.com/arun-choudhry/SocialPulse',
  displayUrl: 'mysocialpulse.web.app',
  tagline: 'Your people, your pulse.',
  summary:
    'A privacy-first social platform designed for close friend circles without algorithmic noise or ad tracking. Built with a React 19 + Vite frontend served by a Spring Boot API, Turso (libSQL) storage, and server-signed Cloudinary media uploads.',
  problem:
    'Mainstream social networks push algorithmic feeds, ad tracking, and noisy public discovery—making it hard to share everyday moments privately with close friends.',
  architecture:
    'React 19 SPA deployed on Firebase Hosting communicates with a containerized Spring Boot (Java 17+) REST API. Account and social records live in Turso (libSQL), while media uploads are signed server-side via Cloudinary so API secrets never reach the browser. Real-time voice and video calls use direct WebRTC.',
  contribution:
    'End-to-end design, Spring Boot API, React frontend, Turso schema initialization, server-signed Cloudinary integration, PBKDF2-SHA256 authentication flow, automated Vitest/Playwright test setup, and Firebase/Docker deployment.',
  challenges: [
    'Keeping Cloudinary API secrets strictly on the server using signed upload parameters from Spring Boot.',
    'Supporting friend-only privacy controls across feeds, 24-hour stories, vertical reels, and view-once photos.',
    'Providing DPDP-style data export and instant account deletion workflows alongside zero ad tracking.',
  ],
  highlights: [
    'Private-first feeds with Public, Friends, or Private visibility controls',
    'Instant friend-only chat with read receipts, view-once photos & WebRTC voice/video calls',
    '24-hour stories and vertical reels up to 90 seconds without algorithmic feeds',
    'PBKDF2-SHA256 secured auth, block lists, reporting, data export & account deletion',
  ],
  stack: ['Java 17+', 'Spring Boot', 'React 19', 'Vite', 'Turso (libSQL)', 'Cloudinary', 'WebRTC', 'Docker', 'Vitest', 'Playwright'],
};

export const projects = [
  {
    id: 'student-spring-mvc',
    number: '02',
    title: 'StudentSpringMVC',
    category: 'Spring MVC Web App',
    year: '2026',
    repoUrl: 'https://github.com/arun-choudhry/MVC',
    liveUrl: null,
    summary:
      'Role-based student management web application built with Spring MVC 5.3, Hibernate 5.6, JSP views, and MySQL 8.',
    problem:
      'Academic teams need a clear separation between administrator record management and student-facing views with persisted relational entities.',
    architecture:
      'Classic layered Spring MVC architecture with controller request routing, JSP server-rendered views, Hibernate ORM entities (one-to-one Student–User mapping), and MySQL 8 persistence built with Maven.',
    contribution:
      'Implemented authentication flow, role-based admin/student dashboards, Hibernate entity mappings, and Maven build configuration.',
    highlights: [
      'Login and logout with session-based role separation',
      'Dedicated Admin and Student dashboards',
      'One-to-one Student and User Hibernate entity mapping',
      'Automatic Hibernate schema updates backed by MySQL 8',
    ],
    challenges: [
      'Configuring clean one-to-one entity mapping and lifecycle synchronization between User and Student records.',
    ],
    stack: ['Java 8', 'Spring MVC 5.3', 'Hibernate 5.6', 'MySQL 8', 'JSP / Servlets', 'Maven'],
  },
  {
    id: 'employee-management',
    number: '03',
    title: 'Employee Management System',
    category: 'Java Servlet & Hibernate App',
    year: '2026',
    repoUrl: 'https://github.com/arun-choudhry/EmployeeMaanagement',
    liveUrl: null,
    summary:
      'Java 17 administration portal for registering and managing employee records using Servlets, JSP, Hibernate 5.6, MySQL 8, and Apache Tomcat 9.',
    problem:
      'Small teams need a straightforward, database-backed web portal to register employees and view records from a central dashboard.',
    architecture:
      'Maven WAR web application deployed on Apache Tomcat 9 using Java Servlets for HTTP handling, JSP/HTML views, and Hibernate 5.6 ORM backed by MySQL 8.',
    contribution:
      'Built administrator login, employee registration workflow, directory dashboard, Hibernate persistence layer, and Maven WAR packaging.',
    highlights: [
      'Administrator login and employee directory dashboard',
      'Employee registration persisted via Hibernate ORM',
      'Maven WAR packaging ready for Apache Tomcat 9',
    ],
    challenges: [
      'Structuring servlet routing and Hibernate session management cleanly for reliable MySQL CRUD operations.',
    ],
    stack: ['Java 17', 'Servlets & JSP', 'Hibernate 5.6', 'MySQL 8', 'Apache Tomcat 9', 'Maven'],
  },
  {
    id: 'hospital-management',
    number: '04',
    title: 'Hospital Management System',
    category: 'Java Servlet & JDBC App',
    year: '2026',
    repoUrl: 'https://github.com/arun-choudhry/HospitalManagement',
    liveUrl: null,
    summary:
      'Java Servlet/JSP hospital management portal with staff sign-in, session management, patient/staff registration, and direct JDBC persistence to MySQL.',
    problem:
      'Clinics need a simple web interface for authorized staff to register and review patient and staff records stored in a relational database.',
    architecture:
      'Dynamic Web Project targeting Apache Tomcat 9 with Java Servlets, JSP templates, HTML/CSS/JS frontend, and MySQL Connector/J via JDBC.',
    contribution:
      'Implemented staff authentication, session handling, patient and staff registration flows, dashboard layout, and JDBC data access layer.',
    highlights: [
      'Staff sign-in with HTTP session handling',
      'Responsive dashboard for hospital records',
      'New patient and staff registration backed by MySQL via JDBC',
    ],
    challenges: [
      'Managing JDBC connections and SQL queries cleanly across staff and patient registration workflows.',
    ],
    stack: ['Java', 'Servlets & JSP', 'JDBC', 'MySQL', 'Apache Tomcat 9', 'HTML / CSS / JS'],
  },
  {
    id: 'car-management',
    number: '05',
    title: 'Car Management',
    category: 'Java & Jakarta Persistence App',
    year: '2026',
    repoUrl: 'https://github.com/arun-choudhry/CarManagement',
    liveUrl: null,
    summary:
      'Java 17 web application for adding and managing vehicle records using Hibernate ORM / Jakarta Persistence, Servlets/JSP, MySQL, and Maven.',
    problem:
      'Inventory managers need a clean browser-based dashboard to track and update vehicle records without spreadsheets.',
    architecture:
      'Maven-managed WAR application combining Jakarta Persistence / Hibernate ORM with MySQL storage and Servlet/JSP presentation for Tomcat 9.',
    contribution:
      'Developed admin login, car dashboard, record creation/management workflows, and Hibernate/JPA persistence configuration.',
    highlights: [
      'Admin login and car inventory dashboard',
      'Add and manage vehicle records persisted in MySQL',
      'Hibernate ORM / Jakarta Persistence with Maven WAR build',
    ],
    challenges: [
      'Mapping vehicle records reliably with Jakarta Persistence / Hibernate inside a Tomcat WAR deployment.',
    ],
    stack: ['Java 17', 'Hibernate ORM', 'Jakarta Persistence', 'Servlets & JSP', 'MySQL', 'Maven'],
  },
  {
    id: 'student-management',
    number: '06',
    title: 'Student Management',
    category: 'Java Servlet & Hibernate App',
    year: '2026',
    repoUrl: 'https://github.com/arun-choudhry/StudentManagement',
    liveUrl: null,
    summary:
      'Java 17 web app for registering and viewing student personal and academic records with Servlets/JSP, Hibernate ORM, MySQL, and JUnit 5.',
    problem:
      'Educational departments need a structured portal to capture personal and academic student details and view them in one place.',
    architecture:
      'Servlet/JSP MVC-style web application using Hibernate ORM for MySQL persistence, Maven for build management, and JUnit 5 for unit testing.',
    contribution:
      'Built student registration, directory listing view, Hibernate data layer, and JUnit 5 project configuration.',
    highlights: [
      'Student registration capturing personal and academic data',
      'Directory listing backed by Hibernate ORM and MySQL',
      'Maven build configured with JUnit 5 and Tomcat 9 deployment',
    ],
    challenges: [
      'Validating and persisting multi-field student records consistently through Hibernate and MySQL.',
    ],
    stack: ['Java 17', 'Servlets & JSP', 'Hibernate ORM', 'MySQL', 'JUnit 5', 'Maven'],
  },
];

export const education = [
  {
    id: 'cdac',
    period: 'Aug 2026 – Feb 2027',
    degree: 'PGCP-AC · Advanced Computing',
    institution: 'CDAC, Bangalore',
    status: 'Currently pursuing',
    details:
      'Focused training in Java full-stack engineering, Spring MVC & Spring Boot, Hibernate, relational databases, REST APIs, and modern React web development.',
    coursework: ['Core & Advanced Java', 'Spring Boot & MVC', 'Hibernate & JDBC', 'React & Web Dev', 'MySQL'],
  },
  {
    id: 'btech',
    period: '2024',
    degree: 'B.Tech · Computer Science Engineering',
    institution: 'Computer Science Engineering Graduate',
    status: 'Completed',
    details:
      'Undergraduate foundation in computer science fundamentals, object-oriented programming, database management systems, and web application development.',
    coursework: ['Object-Oriented Programming', 'DBMS & SQL', 'Data Structures', 'Web Technologies'],
  },
];

export const developerHighlights = [
  {
    label: 'Primary Focus',
    value: 'Java + React Full Stack',
    detail: 'Spring Boot REST APIs paired with clean, responsive React interfaces.',
  },
  {
    label: 'Education',
    value: 'B.Tech CSE · CDAC',
    detail: 'Graduated in 2024; currently completing Advanced Computing at CDAC Bangalore.',
  },
  {
    label: 'Verified Code',
    value: '6 Public Repositories',
    detail: 'Live full-stack SocialPulse platform plus 5 Java Servlet/MVC/Hibernate web apps.',
  },
];
