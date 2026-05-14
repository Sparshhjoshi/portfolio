// Portfolio Mock Data — Yashi Jain (Resume Accurate)

export const personalInfo = {
  name: "Yashi Jain",
  role: "Software Engineer | AI ML engineer",
  summary:
    "Computer Science undergraduate with knowledge of AI and machine learning. Passionate about building scalable web applications, clean APIs, and applying AI techniques to solve real-world problems.",
  email: "yashij2007@gmail.com",
  linkedin: "http://linkedin.com/in/yashi-jain-859674346",
  github: "https://github.com/20yashii",
  location: "Udaipur, Rajasthan, India",
  resumeLink: "/resume.pdf",
};

export const skills = [
  { name: "React.js", icon: "Code2" },
  { name: "Node.js", icon: "Server" },
  { name: "Express.js", icon: "Server" },
  { name: "JavaScript (ES6+)", icon: "FileCode" },
  { name: "Python", icon: "FileCode" },
  { name: "FastAPI", icon: "Server" },
  { name: "MongoDB", icon: "Database" },
  { name: "PostgreSQL", icon: "HardDrive" },
  { name: "MySQL", icon: "HardDrive" },
  { name: "Machine Learning", icon: "Brain" },
  { name: "OpenCV", icon: "Brain" },
  { name: "Git & GitHub", icon: "Code2" },
];

export const projects = [
  {
    id: 1,
    title: "Adaptive Traffic Signal Timer",
    description:
      "The Adaptive Traffic Signal Timer (ATST) offers a scalable and efficient solution by dynamically adjusting signal durations using real-time traffic data." ,
    longDescription:
    "This platform operates by collecting data from various sensors and analyzing it to optimize signal durations, which helps improve traffic flow, reduce congestion, and enhance road safety.",
    techStack: [
      "React.js",
      "HTML, CSS",
      "Python ",
      "OpenCV",
      "tensorflow",
      "MySQL",
    ],
    category: "AI ML embedded system",
    link: "#",
    github: null,
    featured: true,
    image: null,
  },
  
];

export const navLinks = [
  { name: "Home", path: "/" },
  { name: "Portfolio", path: "/portfolio" },
  { name: "Contact", path: "/contact" },
];
