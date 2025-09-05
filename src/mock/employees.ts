export interface Comment {
  id: string;
  author: string;
  date: string;
  content: string;
  type: "performance" | "general" | "hr" | "manager";
}

export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  age: number;
  gender: string;
  nationality: string;
  employment?: {
    position: string;
    department: string;
    startDate: string;
    salary: number;
  };
  performance?: {
    rating: number;
    goals: string[];
    achievements: string[];
  };
  compensation?: {
    baseSalary: number;
    bonus: number;
    benefits: string[];
  };
  development?: {
    skills: string[];
    trainingCompleted: string[];
    careerGoals: string[];
  };
  comments?: Comment[];
}

export const employees: Employee[] = [
  {
    id: "JWS3442",
    firstName: "John",
    lastName: "Smith",
    email: "john.smith@example.com",
    age: 42,
    gender: "Male",
    nationality: "British",
    employment: {
      position: "Senior Software Engineer",
      department: "Engineering",
      startDate: "2020-03-15",
      salary: 85000,
    },
    performance: {
      rating: 4.5,
      goals: ["Complete project migration", "Mentor junior developers"],
      achievements: [
        "Led successful API refactoring",
        "Improved code coverage by 30%",
      ],
    },
    compensation: {
      baseSalary: 85000,
      bonus: 12000,
      benefits: ["Health Insurance", "Dental Insurance", "Retirement Plan"],
    },
    development: {
      skills: ["React", "TypeScript", "Node.js", "AWS"],
      trainingCompleted: ["Advanced React Patterns", "Cloud Architecture"],
      careerGoals: ["Technical Lead", "Solution Architect"],
    },
    comments: [
      {
        id: "c1",
        author: "David Wilson",
        date: "2024-01-15",
        content:
          "John has shown excellent leadership skills during the API migration project. His ability to mentor junior developers is outstanding.",
        type: "performance",
      },
      {
        id: "c2",
        author: "HR Team",
        date: "2024-01-10",
        content:
          "Annual review completed. John consistently exceeds expectations and is ready for promotion consideration.",
        type: "hr",
      },
      {
        id: "c3",
        author: "Maria Johnson",
        date: "2023-12-20",
        content:
          "Great collaboration on the product requirements. John always provides valuable technical insights.",
        type: "general",
      },
    ],
  },
  {
    id: "MJ2341",
    firstName: "Maria",
    lastName: "Johnson",
    email: "maria.johnson@example.com",
    age: 35,
    gender: "Female",
    nationality: "American",
    employment: {
      position: "Product Manager",
      department: "Product",
      startDate: "2019-07-22",
      salary: 95000,
    },
    performance: {
      rating: 4.8,
      goals: ["Launch new product line", "Improve user engagement"],
      achievements: [
        "Increased user retention by 25%",
        "Launched 3 successful features",
      ],
    },
    compensation: {
      baseSalary: 95000,
      bonus: 18000,
      benefits: ["Health Insurance", "Vision Insurance", "Stock Options"],
    },
    development: {
      skills: ["Product Strategy", "Data Analysis", "User Research", "Agile"],
      trainingCompleted: ["Advanced Analytics", "Leadership Development"],
      careerGoals: ["Senior Product Manager", "VP of Product"],
    },
    comments: [
      {
        id: "c4",
        author: "CEO",
        date: "2024-01-20",
        content:
          "Maria's product vision has been instrumental in our recent success. Her user-centric approach is exemplary.",
        type: "manager",
      },
      {
        id: "c5",
        author: "John Smith",
        date: "2024-01-12",
        content:
          "Working with Maria on product requirements is always smooth. She communicates technical needs clearly.",
        type: "general",
      },
    ],
  },
  {
    id: "RB1234",
    firstName: "Robert",
    lastName: "Brown",
    email: "robert.brown@example.com",
    age: 28,
    gender: "Male",
    nationality: "Canadian",
    employment: {
      position: "UX Designer",
      department: "Design",
      startDate: "2021-11-10",
      salary: 70000,
    },
    performance: {
      rating: 4.2,
      goals: ["Redesign mobile app", "Improve accessibility"],
      achievements: [
        "Created new design system",
        "Reduced user complaints by 40%",
      ],
    },
    compensation: {
      baseSalary: 70000,
      bonus: 8000,
      benefits: [
        "Health Insurance",
        "Flexible Work Schedule",
        "Professional Development Budget",
      ],
    },
    development: {
      skills: ["Figma", "User Research", "Prototyping", "Accessibility"],
      trainingCompleted: ["Advanced Figma", "Accessibility Guidelines"],
      careerGoals: ["Senior UX Designer", "Design Lead"],
    },
    comments: [
      {
        id: "c6",
        author: "Design Lead",
        date: "2024-01-08",
        content:
          "Robert's design system work has significantly improved our design consistency across products.",
        type: "performance",
      },
      {
        id: "c7",
        author: "Maria Johnson",
        date: "2023-12-15",
        content:
          "The mobile app redesign looks fantastic. Robert really understood our user needs.",
        type: "general",
      },
    ],
  },
  {
    id: "AS5678",
    firstName: "Anna",
    lastName: "Smirnova",
    email: "anna.smirnova@example.com",
    age: 31,
    gender: "Female",
    nationality: "Russian",
    employment: {
      position: "Data Scientist",
      department: "Analytics",
      startDate: "2021-02-01",
      salary: 92000,
    },
    performance: {
      rating: 4.6,
      goals: ["Implement ML models", "Optimize data pipelines"],
      achievements: [
        "Improved prediction accuracy by 35%",
        "Reduced processing time by 50%",
      ],
    },
    compensation: {
      baseSalary: 92000,
      bonus: 15000,
      benefits: ["Health Insurance", "Remote Work", "Learning Budget"],
    },
    development: {
      skills: ["Python", "Machine Learning", "SQL", "TensorFlow"],
      trainingCompleted: ["Advanced ML Algorithms", "Big Data Processing"],
      careerGoals: ["Senior Data Scientist", "ML Engineering Lead"],
    },
    comments: [
      {
        id: "c8",
        author: "Analytics Director",
        date: "2024-01-18",
        content:
          "Anna's ML models have significantly improved our prediction capabilities. Excellent technical work.",
        type: "performance",
      },
      {
        id: "c9",
        author: "HR Team",
        date: "2024-01-05",
        content:
          "Remote work arrangement is working well for Anna. High productivity and engagement.",
        type: "hr",
      },
    ],
  },
  {
    id: "DW9012",
    firstName: "David",
    lastName: "Wilson",
    email: "david.wilson@example.com",
    age: 45,
    gender: "Male",
    nationality: "Australian",
    employment: {
      position: "Engineering Manager",
      department: "Engineering",
      startDate: "2018-09-12",
      salary: 120000,
    },
    performance: {
      rating: 4.7,
      goals: ["Scale engineering team", "Improve development processes"],
      achievements: [
        "Reduced deployment time by 60%",
        "Increased team productivity by 40%",
      ],
    },
    compensation: {
      baseSalary: 120000,
      bonus: 25000,
      benefits: ["Health Insurance", "Stock Options", "Executive Package"],
    },
    development: {
      skills: ["Team Leadership", "System Architecture", "DevOps", "Agile"],
      trainingCompleted: ["Executive Leadership", "Advanced System Design"],
      careerGoals: ["VP of Engineering", "CTO"],
    },
    comments: [
      {
        id: "c10",
        author: "CTO",
        date: "2024-01-25",
        content:
          "David's leadership has transformed our engineering processes. Ready for VP consideration.",
        type: "manager",
      },
      {
        id: "c11",
        author: "John Smith",
        date: "2024-01-14",
        content:
          "Great manager who provides clear direction and supports team growth.",
        type: "general",
      },
    ],
  },
  {
    id: "LG3456",
    firstName: "Lisa",
    lastName: "Garcia",
    email: "lisa.garcia@example.com",
    age: 29,
    gender: "Female",
    nationality: "Spanish",
    employment: {
      position: "Marketing Specialist",
      department: "Marketing",
      startDate: "2022-01-15",
      salary: 65000,
    },
    performance: {
      rating: 4.3,
      goals: ["Increase brand awareness", "Launch digital campaigns"],
      achievements: [
        "Boosted social media engagement by 80%",
        "Generated 200+ qualified leads",
      ],
    },
    compensation: {
      baseSalary: 65000,
      bonus: 7000,
      benefits: ["Health Insurance", "Flexible Hours", "Creative Budget"],
    },
    development: {
      skills: ["Digital Marketing", "Content Creation", "Analytics", "SEO"],
      trainingCompleted: ["Google Ads Certification", "Content Strategy"],
      careerGoals: ["Senior Marketing Manager", "Marketing Director"],
    },
    comments: [
      {
        id: "c12",
        author: "Marketing Director",
        date: "2024-01-22",
        content:
          "Lisa's social media campaigns have exceeded all expectations. Creative and data-driven approach.",
        type: "performance",
      },
    ],
  },
  {
    id: "TC7890",
    firstName: "Thomas",
    lastName: "Chen",
    email: "thomas.chen@example.com",
    age: 33,
    gender: "Male",
    nationality: "Chinese",
    employment: {
      position: "DevOps Engineer",
      department: "Engineering",
      startDate: "2020-08-20",
      salary: 88000,
    },
    performance: {
      rating: 4.4,
      goals: ["Automate deployment pipeline", "Improve system reliability"],
      achievements: [
        "Achieved 99.9% uptime",
        "Reduced deployment errors by 75%",
      ],
    },
    compensation: {
      baseSalary: 88000,
      bonus: 13000,
      benefits: ["Health Insurance", "Tech Allowance", "Conference Budget"],
    },
    development: {
      skills: ["Docker", "Kubernetes", "AWS", "Terraform"],
      trainingCompleted: [
        "AWS Solutions Architect",
        "Kubernetes Administration",
      ],
      careerGoals: ["Senior DevOps Engineer", "Platform Engineering Lead"],
    },
    comments: [
      {
        id: "c13",
        author: "David Wilson",
        date: "2024-01-16",
        content:
          "Thomas has been crucial in achieving our uptime goals. Excellent technical skills.",
        type: "performance",
      },
    ],
  },
  {
    id: "EM4567",
    firstName: "Emily",
    lastName: "Martinez",
    email: "emily.martinez@example.com",
    age: 26,
    gender: "Female",
    nationality: "Mexican",
    employment: {
      position: "Junior Frontend Developer",
      department: "Engineering",
      startDate: "2023-03-01",
      salary: 60000,
    },
    performance: {
      rating: 4.0,
      goals: ["Master React ecosystem", "Contribute to major features"],
      achievements: [
        "Completed 5 major UI components",
        "Improved page load speed by 25%",
      ],
    },
    compensation: {
      baseSalary: 60000,
      bonus: 5000,
      benefits: ["Health Insurance", "Learning Budget", "Mentorship Program"],
    },
    development: {
      skills: ["React", "JavaScript", "CSS", "Git"],
      trainingCompleted: ["React Fundamentals", "Modern JavaScript"],
      careerGoals: ["Mid-level Frontend Developer", "Full-stack Developer"],
    },
    comments: [
      {
        id: "c14",
        author: "John Smith",
        date: "2024-01-11",
        content:
          "Emily is progressing well in her React learning. Shows great potential for growth.",
        type: "performance",
      },
      {
        id: "c15",
        author: "HR Team",
        date: "2023-12-28",
        content:
          "Mentorship program is working well for Emily. Good feedback from her mentor.",
        type: "hr",
      },
    ],
  },
  {
    id: "PK8901",
    firstName: "Peter",
    lastName: "Kumar",
    email: "peter.kumar@example.com",
    age: 38,
    gender: "Male",
    nationality: "Indian",
    employment: {
      position: "QA Lead",
      department: "Quality Assurance",
      startDate: "2019-11-05",
      salary: 78000,
    },
    performance: {
      rating: 4.5,
      goals: ["Implement automated testing", "Reduce bug escape rate"],
      achievements: [
        "Increased test coverage to 95%",
        "Reduced manual testing time by 60%",
      ],
    },
    compensation: {
      baseSalary: 78000,
      bonus: 10000,
      benefits: ["Health Insurance", "Flexible Work", "Training Budget"],
    },
    development: {
      skills: [
        "Test Automation",
        "Selenium",
        "API Testing",
        "Performance Testing",
      ],
      trainingCompleted: ["Advanced Test Automation", "Performance Testing"],
      careerGoals: ["QA Manager", "Test Architecture Lead"],
    },
    comments: [
      {
        id: "c16",
        author: "David Wilson",
        date: "2024-01-19",
        content:
          "Peter's automated testing framework has significantly improved our release quality.",
        type: "performance",
      },
    ],
  },
  {
    id: "SL2345",
    firstName: "Sarah",
    lastName: "Lee",
    email: "sarah.lee@example.com",
    age: 27,
    gender: "Female",
    nationality: "Korean",
    employment: {
      position: "HR Coordinator",
      department: "Human Resources",
      startDate: "2022-06-15",
      salary: 55000,
    },
    performance: {
      rating: 4.1,
      goals: [
        "Streamline recruitment process",
        "Improve employee satisfaction",
      ],
      achievements: [
        "Reduced hiring time by 30%",
        "Organized 10+ team building events",
      ],
    },
    compensation: {
      baseSalary: 55000,
      bonus: 4000,
      benefits: [
        "Health Insurance",
        "Professional Development",
        "Wellness Program",
      ],
    },
    development: {
      skills: ["Recruitment", "Employee Relations", "HRIS", "Communication"],
      trainingCompleted: ["HR Fundamentals", "Recruitment Best Practices"],
      careerGoals: ["HR Specialist", "HR Manager"],
    },
    comments: [
      {
        id: "c17",
        author: "HR Director",
        date: "2024-01-21",
        content:
          "Sarah has done excellent work streamlining our recruitment process. Very organized and efficient.",
        type: "performance",
      },
      {
        id: "c18",
        author: "Various Employees",
        date: "2024-01-07",
        content:
          "Team building events organized by Sarah have been great for morale. Very appreciated!",
        type: "general",
      },
    ],
  },
];
