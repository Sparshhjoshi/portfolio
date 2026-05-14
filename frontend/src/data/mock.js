// Portfolio Mock Data — Sparsh Joshi (Resume Accurate)

export const personalInfo = {
  name: "Sparsh Joshi",
  role: "Computer Science Student | Full-Stack Developer",
  summary:
    "Pre-final year Computer Science student at VIT Bhopal focused on building production-oriented systems using Java, Python, and modern web technologies. Experienced in full-stack development, AI/ML integration, backend APIs, and database design. Passionate about applying LLMs, computer vision, and scalable architectures to solve real-world problems.",
  email: "sparshj567@gmail.com",
  linkedin: "https://linkedin.com/in/sparsh-joshi",
  github: "https://github.com/Sparshhjoshi",
  location: "Bhopal, India",
  resumeLink: "/resume.pdf",
};

export const skills = [
  { name: "Java", icon: "FileCode" },
  { name: "Python", icon: "FileCode" },
  { name: "JavaScript", icon: "FileCode" },
  { name: "HTML", icon: "Code2" },
  { name: "CSS", icon: "Code2" },
  { name: "SQL", icon: "Database" },
  { name: "React.js", icon: "Code2" },
  { name: "Node.js", icon: "Server" },
  { name: "Express.js", icon: "Server" },
  { name: "Flask", icon: "Server" },
  { name: "FastAPI", icon: "Server" },
  { name: "MongoDB", icon: "Database" },
  { name: "PostgreSQL", icon: "Database" },
  { name: "MySQL", icon: "Database" },
  { name: "PyTorch", icon: "Brain" },
  { name: "TensorFlow", icon: "Brain" },
  { name: "OpenCV", icon: "Brain" },
  { name: "Docker", icon: "Server" },
  { name: "AWS", icon: "Server" },
  { name: "Git & GitHub", icon: "Code2" },
];

export const projects = [
  {
    id: 1,
    title: "Medicare System",
    description:
      "Building a scalable full-stack healthcare management platform featuring role-based dashboards for patients, doctors, and administrators with secure JWT-based authentication.",
    longDescription:
      "Implemented RESTful APIs for appointment scheduling, vitals tracking, and structured medical history storage using SQLAlchemy ORM with PostgreSQL. Integrated multilingual AI health summaries via LLM APIs and automated PDF medical report generation.",
    techStack: [
      "Flask",
      "SQLAlchemy",
      "React.js",
      "PostgreSQL",
      "JWT",
      "LLM Integration",
    ],
    category: "Full-Stack Development",
    link: "#",
    github: null,
    featured: true,
    image: null,
  },
  {
    id: 2,
    title: "Bank Management System",
    description:
      "Designed and developed a desktop-based banking application with deposit, withdrawal, PIN change, balance inquiry, and mini-statement modules for end-to-end transaction simulation.",
    longDescription:
      "Integrated MySQL via JDBC with a structured relational schema for secure transaction handling; applied OOP principles and event-driven GUI logic using Java Swing and AWT.",
    techStack: [
      "Java",
      "Swing",
      "MySQL",
      "JDBC",
      "OOP",
    ],
    category: "Desktop Application",
    link: "#",
    github: "#",
    featured: true,
    image: null,
  },
  {
    id: 3,
    title: "AI Marketing API",
    description:
      "Developed a JWT-secured multi-agent content generation system leveraging HuggingFace LLMs with FAISS/Chroma vector search for personalized user segmentation and marketing outputs.",
    longDescription:
      "Structured modular FastAPI endpoints following RESTful principles, containerized with Docker for scalable backend deployment on cloud infrastructure.",
    techStack: [
      "FastAPI",
      "HuggingFace",
      "FAISS",
      "Docker",
      "JWT",
      "RESTful API",
    ],
    category: "AI/ML API",
    link: "#",
    github: null,
    featured: false,
    image: null,
  },
  {
    id: 4,
    title: "Blender Addon – Cube Grid & Mesh Operations",
    description:
      "Developed a custom Blender addon providing a 3D Viewport UI panel for procedural cube grid generation, collection-based object management, selective deletion, and mesh merging.",
    longDescription:
      "Demonstrated proper Blender addon structure, UI–logic separation, and context-aware operator design using the bpy Python API with a clean, user-friendly interface.",
    techStack: [
      "Python",
      "Blender",
      "bpy API",
      "3D Graphics",
    ],
    category: "3D Development",
    link: "#",
    github: null,
    featured: false,
    image: null,
  },
  {
    id: 5,
    title: "Kiddle – Child-Safe Web Browser",
    description:
      "Developed a web-based child-safe browser with filtered search mechanisms, controlled routing, and backend logic restricting unsafe content to promote educational browsing.",
    longDescription:
      "Designed a clean, responsive UI focused on simplicity and accessibility for young users while maintaining robust server-side content filtering.",
    techStack: [
      "Flask",
      "HTML",
      "CSS",
      "JavaScript",
      "Web Security",
    ],
    category: "Web Development",
    link: "#",
    github: null,
    featured: false,
    image: null,
  },
];

export const navLinks = [
  { name: "Home", path: "/" },
  { name: "Portfolio", path: "/portfolio" },
  { name: "Contact", path: "/contact" },
];
