/* Everything on the site that will grow over time. To add something, copy an entry and change the words.
   The newest or most important entry goes first. Fields marked "optional" can be left out. */
window.SITE = {

  /* status: "Published 11 June 2026", "Under review", "Accepted" ...   link: optional */
  research: [
    { status: "Published 11 June 2026",
      title: "Tree-Augmented Naive Bayes for interpretable early dengue detection using routine hematological parameters as a proof-of-concept case study from resource-limited Bangladesh",
      note: "Co-author. Discover Viruses, Springer Nature.",
      link: "https://doi.org/10.1007/s44370-026-00046-z" },
    { status: "Under review",
      title: "Predicting Smartphone Addiction Using Interpretable Machine Learning: Development of a Screening Tool for University Health Services in Bangladesh",
      note: "Co-author. Research manuscript." }
  ],

  /* picture on the monitor: "report", "calendar", "pulse", "books" or "code"
     image: optional, a screenshot file to show instead of the drawing   tech: optional */
  projects: [
    { name: "PageOver", picture: "report",
      text: "An intelligent project analysis platform. A 2026 team project that automates the analysis and evaluation of software projects.",
      tech: "React, TypeScript, Tailwind CSS, Octokit.js, GitHub REST API, TanStack Query, jsPDF" },
    { name: "SmartEvent", picture: "calendar",
      text: "A centralized event management system for coordinating events, managing workflows and organizing tasks." },
    { name: "Hospital Management System", picture: "pulse",
      text: "Patient and appointment management features, designed in Java." },
    { name: "Library Management System", picture: "books",
      text: "A console application in C for managing library records." }
  ],

  /* certificates with a picture: size is the picture's width and height */
  certificates: [
    { title: "Getting Started with Machine Learning Algorithms", note: "Simplilearn SkillUp, 19 April 2026. Certificate code 10127518", image: "images/cert1.webp", size: [1400, 990] },
    { title: "Leadership Qualities: Boss VS Leader", note: "GoEdu, 24 June 2026", image: "images/cert2.webp", size: [1400, 788] },
    { title: "Basic Fundamentals of Scouting", note: "GoEdu, 24 June 2026", image: "images/cert3.webp", size: [1400, 788] },
    { title: "Class Opener & Wrapping Toolkit: 31 Teaching Strategies", note: "GoEdu, 23 June 2026", image: "images/cert4.webp", size: [1400, 788] }
  ],

  /* courses and training without a picture */
  courses: [
    { title: "Introduction to Cybersecurity", note: "Cisco Networking Academy, 27 July 2026" },
    { title: "Google Cybersecurity Professional Certificate", note: "Coursera" },
    { title: "Guided cybersecurity labs and learning paths", note: "TryHackMe" }
  ],

  /* image: optional, the certificate picture. The pass then gets a "See certificate" button */
  volunteering: [
    { event: "Cybersecurity awareness program", by: "Cyber Security Center, Daffodil International University" },
    { event: "Golden Vult event", by: "Daffodil International University" },
    { event: "Book publication ceremony of Dr. Md. Sabur Khan", by: "Daffodil International University", text: "Helped coordinate the event and look after guests." }
  ]
};
