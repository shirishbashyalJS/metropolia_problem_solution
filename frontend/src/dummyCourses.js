const SHARED_ORIENTATION = {
  id: "orientation",
  title: "Orientation to Information Technology",
  creditsLabel: "(45) 60 / 60 credits",
  courses: [
    { name: "Software 1", credits: 15, grade: "5", status: "done" },
    { name: "Software 2", credits: 15, grade: "4", status: "done" },
    { name: "Hardware 1", credits: 15, grade: "5", status: "done" },
    { name: "Hardware 2", credits: 15, grade: "", status: "ongoing" },
  ],
};

const SOFTWARE_FUNDAMENTALS = {
  id: "fundamental",
  title: "Fundamental Professional Studies",
  creditsLabel: "(0) 30 / 30 credits",
  subtitle: "Basics of Software Engineering (all selected)",
  courses: [
    { name: "Object-oriented Programming", credits: 10, grade: "", status: "planned" },
    { name: "Programming Project", credits: 5, grade: "", status: "planned" },
    { name: "Web Development", credits: 10, grade: "", status: "planned" },
    { name: "Web Project", credits: 5, grade: "", status: "planned" },
  ],
};

const IOT_FUNDAMENTALS = {
  id: "fundamental",
  title: "Fundamental Professional Studies",
  creditsLabel: "(0) 30 / 30 credits",
  subtitle: "Basics of Embedded & IoT Systems (all selected)",
  courses: [
    { name: "Embedded C Programming", credits: 10, grade: "", status: "planned" },
    { name: "Microcontrollers & Sensors Project", credits: 5, grade: "", status: "planned" },
    { name: "Digital Electronics & Interfaces", credits: 10, grade: "", status: "planned" },
    { name: "IoT Communication Project", credits: 5, grade: "", status: "planned" },
  ],
};

const SHARED_TAIL = [
  {
    id: "innovation",
    title: "Innovation Project & General Studies",
    creditsLabel: "(0) 15 / 15 credits",
    courses: [
      { name: "Multidisciplinary Innovation Project", credits: 10, grade: "", status: "planned" },
      { name: "Technical Communication & Working Life Skills", credits: 5, grade: "", status: "planned" },
    ],
  },
  {
    id: "placement",
    title: "Work Placement",
    creditsLabel: "(0) 30 / 30 credits",
    courses: [
      { name: "Work Placement 1", credits: 15, grade: "", status: "planned" },
      { name: "Work Placement 2", credits: 15, grade: "", status: "planned" },
    ],
  },
  {
    id: "thesis",
    title: "Bachelor's Thesis",
    creditsLabel: "(0) 15 / 15 credits",
    courses: [
      { name: "Bachelor's Thesis & Maturity Test", credits: 15, grade: "", status: "planned" },
    ],
  },
];

export const CURRICULA_BY_SPECIALIZATION = {
  "1. The whole curriculum of Information Technology": [
    SHARED_ORIENTATION,
    SOFTWARE_FUNDAMENTALS,
    {
      id: "advanced",
      title: "Advanced Professional Studies",
      creditsLabel: "(0) 60 / 60 credits",
      subtitle: "Information Technology Core (60 ECTS)",
      courses: [
        { name: "Algorithms and Data Structures", credits: 10, grade: "", status: "planned" },
        { name: "Cloud Services and DevOps", credits: 10, grade: "", status: "planned" },
        { name: "Cybersecurity Essentials", credits: 10, grade: "", status: "planned" },
        { name: "Mobile & Web Architectures", credits: 10, grade: "", status: "planned" },
        { name: "Applied AI & Data Analytics", credits: 10, grade: "", status: "planned" },
        { name: "IT Capstone Project", credits: 10, grade: "", status: "planned" },
      ],
    },
    {
      id: "electives",
      title: "Elective Studies",
      creditsLabel: "(0) 30 / 30 credits",
      courses: [
        { name: "Linux System Administration", credits: 10, grade: "", status: "planned" },
        { name: "Database Design & SQL", credits: 10, grade: "", status: "planned" },
        { name: "Agile Software Development", credits: 10, grade: "", status: "planned" },
      ],
    },
    ...SHARED_TAIL,
  ],

  "Software Engineering: Mobile Development": [
    SHARED_ORIENTATION,
    SOFTWARE_FUNDAMENTALS,
    {
      id: "advanced",
      title: "Advanced Professional Studies",
      creditsLabel: "(0) 60 / 60 credits",
      subtitle: "Mobile Development (choose 60-60 ECTS)",
      courses: [
        { name: "Android Application Development (Kotlin)", credits: 10, grade: "", status: "planned" },
        { name: "iOS Application Development (Swift)", credits: 10, grade: "", status: "planned" },
        { name: "Cross-Platform Mobile Development (React Native / Flutter)", credits: 10, grade: "", status: "planned" },
        { name: "Mobile UI/UX & Accessibility", credits: 5, grade: "", status: "planned" },
        { name: "Mobile Backend & Cloud APIs", credits: 10, grade: "", status: "planned" },
        { name: "Mobile Development Capstone Project", credits: 15, grade: "", status: "planned" },
      ],
    },
    {
      id: "electives",
      title: "Elective Studies",
      creditsLabel: "(0) 30 / 30 credits",
      courses: [
        { name: "Mobile Security & Testing", credits: 10, grade: "", status: "planned" },
        { name: "GraphQL & Modern Web APIs", credits: 10, grade: "", status: "planned" },
        { name: "CI/CD for Mobile Apps", credits: 10, grade: "", status: "planned" },
      ],
    },
    ...SHARED_TAIL,
  ],

  "Smart IoT Systems: Embedded IoT Devices": [
    SHARED_ORIENTATION,
    IOT_FUNDAMENTALS,
    {
      id: "advanced",
      title: "Advanced Professional Studies",
      creditsLabel: "(0) 60 / 60 credits",
      subtitle: "Embedded IoT Devices (choose 60-60 ECTS)",
      courses: [
        { name: "Real-Time Operating Systems (RTOS)", credits: 10, grade: "", status: "planned" },
        { name: "Embedded Linux Systems", credits: 10, grade: "", status: "planned" },
        { name: "Wireless Sensor Networks & MQTT", credits: 10, grade: "", status: "planned" },
        { name: "Edge Computing & Signal Processing", credits: 10, grade: "", status: "planned" },
        { name: "Hardware Security & PCB Prototyping", credits: 5, grade: "", status: "planned" },
        { name: "Smart IoT Capstone Project", credits: 15, grade: "", status: "planned" },
      ],
    },
    {
      id: "electives",
      title: "Elective Studies",
      creditsLabel: "(0) 30 / 30 credits",
      courses: [
        { name: "Low-Power BLE & LoRaWAN Systems", credits: 10, grade: "", status: "planned" },
        { name: "IoT Cloud Platforms & Telemetry", credits: 10, grade: "", status: "planned" },
        { name: "Embedded Rust Programming", credits: 10, grade: "", status: "planned" },
      ],
    },
    ...SHARED_TAIL,
  ],

  "Software Engineering: Machine Learning": [
    SHARED_ORIENTATION,
    SOFTWARE_FUNDAMENTALS,
    {
      id: "advanced",
      title: "Advanced Professional Studies",
      creditsLabel: "(0) 60 / 60 credits",
      subtitle: "Machine Learning (choose 60-60 ECTS)",
      courses: [
        { name: "Mathematics for Machine Learning", credits: 10, grade: "", status: "planned" },
        { name: "Supervised & Unsupervised Learning", credits: 10, grade: "", status: "planned" },
        { name: "Deep Learning & Neural Networks", credits: 10, grade: "", status: "planned" },
        { name: "Natural Language Processing & LLMs", credits: 10, grade: "", status: "planned" },
        { name: "MLOps & Model Deployment", credits: 5, grade: "", status: "planned" },
        { name: "Applied Machine Learning Project", credits: 15, grade: "", status: "planned" },
      ],
    },
    {
      id: "electives",
      title: "Elective Studies",
      creditsLabel: "(0) 30 / 30 credits",
      courses: [
        { name: "Data Engineering & Pipelines", credits: 10, grade: "", status: "planned" },
        { name: "Computer Vision Applications", credits: 10, grade: "", status: "planned" },
        { name: "AI Ethics & Responsible AI", credits: 10, grade: "", status: "planned" },
      ],
    },
    ...SHARED_TAIL,
  ],
};