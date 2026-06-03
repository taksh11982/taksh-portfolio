export const siteConfig = {
  name: "Taksh Lade",
  title: "4th Year IT Student at DDU, Nadiad",
  description: "Portfolio website of Taksh Lade",
  accentColor: "#1d4ed8",
  resumeUrl: "/4thyearResume.pdf", // Place your resume PDF at public/resume.pdf
  avatarUrl: "/profile.jpeg", // Place your profile photo at public/avatar.png
  social: {
    email: "takshlade982@gmail.com",
    linkedin: "https://linkedin.com/in/tāksh-lådë-47a523290/",
    twitter: "https://x.com/TakshLade",
    github: "https://github.com/taksh11982",
    phone: "9016257681",
    leetcode: "https://leetcode.com/taksh11982",
    codechef: "https://www.codechef.com/users/takshlade982",
    codeforces: "https://codeforces.com/profile/takshlade982",
  },
  aboutMe:
    "Fourth-year B.Tech Information Technology student with extensive experience in programming, data structures, and web development. I actively contribute to open-source projects on GitHub, building practical solutions and honing my development skills. With a strong interest in problem solving, I have solved over 650 challenges on LeetCode and achieved a contest rating of 1633. Passionate about staying updated with the latest technologies, I enjoy tackling complex problems and collaborating on impactful projects. Eager to leverage my technical skills and creativity to contribute to real-world solutions and advance my career in IT.",
  skills: ["Java","Spring Boot", "React", "MySQL", "Python", "AWS", "Docker"],
  projects: [
    {
      name: "CodeDuelZ: A 1v1 Competitive Coding Platform",
      description:
        "Built a real-time 1v1 competitive coding platform using Spring Boot and React with WebSocket-based matchmaking, live synchronization, and Firebase-authenticated REST APIs. Integrated Codeforces problem fetching via Jsoup scraping with caching and database-backed test case management for efficient code evaluation.",
      github: "https://github.com/taksh11982/CodeDuelZ",
      demo: "https://codeduelz.vercel.app/?ref=devportfolio",
      skills: ["ReactJS", "Spring Boot", "WebSockets", "JWT", "PostgreSQL/Supabase", "STOMP", "Monaco Editor"],
    },
    {
      name: "Blog App apis",
      description:
        "Designed and implemented RESTful APIs for a Blog App using Spring Boot, enabling CRUD operations for posts, comments, and user management. Integrated JWT-based authentication and role-based access control to secure endpoints, and utilized PostgreSQL for data persistence with JPA/Hibernate for efficient database interactions.",
      github: "https://github.com/taksh11982/BlogAppApis",
      skills: ["Spring Boot", "Spring Security", "JPA", "PostgreSQL", "React", "Tailwind CSS"],
    },
    {
      name: "CloudCanvas-Architect: A Cloud Architecture Design Tool",
      description:
        "A visual AWS architecture designer with drag‑and‑drop canvas, cost analytics, and one‑click CloudFormation deployment, plus templates and public sharing for reusable designs",
      github: "https://github.com/Madhurq/CloudCanvas-Architect",
      demo: "https://cloudcanvas-architect-1.onrender.com//?ref=devportfolio",
      skills: ["Node.js", "Express", "PostgreSQL (Supabase)", "AWS SDK", "Docker"],//Node.js, Express, PostgreSQL (Supabase), AWS SDK, Docker
    },
    {
      name: "AiEmailReplyGenerator: AI-Powered Email Reply Extension",
      description:
      "Developed an AI-powered Firefox extension that generates context-aware email replies. Built a Spring Boot backend and integrated browser extension APIs to automate email drafting and improve productivity.",
      github: "https://github.com/taksh11982/EmailAiReplyGenerator",
      //demo: "https://cloudcanvas-architect-1.onrender.com//?ref=devportfolio",
      skills: ["HTML", "CSS", "JavaScript", "WebExtension APIs", "Spring Boot"],//HTML, CSS, JavaScript, WebExtension APIs, Spring Boot
    },
    {
      name: "SpringAiHelpdesk",
      description:
      "Established an AI-assisted helpdesk application with a Spring Boot backend (Spring AI) and a React + Vite frontend, implementing streaming assistant replies and per-chat context. Integrated AI tools for ticket CRUD and email actions, backed by MySQL and a simple ticket service.",
      github: "https://github.com/taksh11982/SpringAiHelpdesk",
      //demo: "https://cloudcanvas-architect-1.onrender.com//?ref=devportfolio",
      skills: ["Java", "Spring AI", "Reactor", "MySQL", "React", "Vite"],//Java, SpringAi, Reactor, MySQL, React, Vite.
    },
  ],
  // experience: [
  //   {
  //     company: "Tech Company",
  //     title: "Senior Software Engineer",
  //     dateRange: "Jan 2022 - Present",
  //     bullets: [
  //       "Led development of microservices architecture serving 1M+ users",
  //       "Reduced API response times by 40% through optimization",
  //       "Mentored team of 5 junior developers",
  //     ],
  //   },
  //   {
  //     company: "Startup Inc",
  //     title: "Full Stack Developer",
  //     dateRange: "Jun 2020 - Dec 2021",
  //     bullets: [
  //       "Built and launched MVP product from scratch using React and Node.js",
  //       "Implemented CI/CD pipeline reducing deployment time by 60%",
  //       "Collaborated with product team to define technical requirements",
  //     ],
  //   },
  //   {
  //     company: "Digital Agency",
  //     title: "Frontend Developer",
  //     dateRange: "Aug 2018 - May 2020",
  //     bullets: [
  //       "Developed responsive web applications for 20+ clients",
  //       "Improved site performance scores by 35% on average",
  //       "Introduced modern JavaScript frameworks to legacy codebases",
  //     ],
  //   },
  // ],
  education: [
    {
      school: "Dharmsinh Desai University, Nadiad",
      degree: "Bachelor of Technology in IT",
      dateRange: "2023 - 2027",
      achievements: [
        "Current CGPA: 8.76/10",
        // "Dean's List all semesters",
        // "President of Computer Science Club",
      ],
    },
    {
      school: "Gurukul Vidhyalaya, Vadodara",
      degree: "Primary and Secondary Education",
      dateRange: "2008 - 2023",
      achievements: [
        "Secured 88% in 10th grade",
        "Secured 80% in 12th grade with Science stream",
      ],
    },
  ],
  achievements: [
    {
      id: 1,
      title: "AWS Academy Cloud Foundations",
      issuer: "Amazon Web Services (AWS)",
      date: "2025",
      description: "Acquired fundamental knowledge of cloud concepts, AWS services, security, architecture, pricing, and support.",
      // Add your certificate image to public/assets/certificates/aws.png and specify path here
      image: "/image1.png",
    },
    {
      id: 2,
      title: "AWS Academy Machine Learning Foundations",
      issuer: "Amazon Web Services (AWS)",
      date: "2026",
      description: "Gained foundational understanding of machine learning concepts, AWS AI/ML services, and practical application of ML models on AWS.",
      // Add your certificate image to public/assets/certificates/aws.png and specify path here
      image: "/image2.png",
    },
    {
      id: 3,
      title: "NPTEL Programming in java",
      issuer: "NPTEL / IIT kharagpur",
      date: "2024",
      description: "Secured result in top 5% of the course participants, demonstrating strong proficiency in Java programming concepts, object-oriented design, and practical coding skills.",
      // Add your certificate image to public/assets/certificates/ncat.png and specify path here
      image: "/image3.png",
    },
    {
      id: 4,
      title: "NPTEL Database Management System",
      issuer: "NPTEL / IIT Kharagpur",
      date: "2025",
      description: "Secured result in top 5% of the course participants, demonstrating strong proficiency in database design, SQL querying, and practical application of database management concepts.",
      // Add your certificate image to public/assets/certificates/cp.png and specify path here
      image: "/nptel_dbms.jpeg",
    }
  ],
};
