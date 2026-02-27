// ===== Student Performance Classification =====

export interface StudentPerformanceInput {
  cgpa: number;       // 0-10
  attendance: number;  // 0-100%
  projectScore: number; // 0-100
  codingRating: number; // 0-10
  internshipCount: number; // 0-5+
}

export type PerformanceCategory = "High" | "Medium" | "Low";

export interface PerformanceResult {
  category: PerformanceCategory;
  score: number; // 0-100
  breakdown: { factor: string; score: number; weight: number; contribution: number }[];
}

export function analyzePerformance(input: StudentPerformanceInput): PerformanceResult {
  const weights = {
    cgpa: 0.30,
    attendance: 0.15,
    projectScore: 0.25,
    codingRating: 0.20,
    internshipCount: 0.10,
  };

  const normalized = {
    cgpa: (input.cgpa / 10) * 100,
    attendance: input.attendance,
    projectScore: input.projectScore,
    codingRating: (input.codingRating / 10) * 100,
    internshipCount: Math.min(input.internshipCount / 3, 1) * 100,
  };

  const breakdown = [
    { factor: "CGPA", score: normalized.cgpa, weight: weights.cgpa, contribution: normalized.cgpa * weights.cgpa },
    { factor: "Attendance", score: normalized.attendance, weight: weights.attendance, contribution: normalized.attendance * weights.attendance },
    { factor: "Project Score", score: normalized.projectScore, weight: weights.projectScore, contribution: normalized.projectScore * weights.projectScore },
    { factor: "Coding Rating", score: normalized.codingRating, weight: weights.codingRating, contribution: normalized.codingRating * weights.codingRating },
    { factor: "Internships", score: normalized.internshipCount, weight: weights.internshipCount, contribution: normalized.internshipCount * weights.internshipCount },
  ];

  const totalScore = breakdown.reduce((sum, b) => sum + b.contribution, 0);

  let category: PerformanceCategory;
  if (totalScore >= 75) category = "High";
  else if (totalScore >= 45) category = "Medium";
  else category = "Low";

  return { category, score: Math.round(totalScore * 10) / 10, breakdown };
}


// ===== Placement Probability Prediction =====

export interface PlacementInput {
  cgpa: number;
  skillsScore: number;      // 0-100
  certifications: number;    // count
  internshipExp: number;     // months
  aptitudeScore: number;     // 0-100
}

export interface PlacementResult {
  probability: number; // 0-100
  factors: { name: string; value: number; weight: number; contribution: number }[];
  recommendation: string;
}

export function predictPlacement(input: PlacementInput): PlacementResult {
  const weights = {
    cgpa: 0.25,
    skillsScore: 0.25,
    certifications: 0.15,
    internshipExp: 0.20,
    aptitudeScore: 0.15,
  };

  const normalized = {
    cgpa: (input.cgpa / 10) * 100,
    skillsScore: input.skillsScore,
    certifications: Math.min(input.certifications / 5, 1) * 100,
    internshipExp: Math.min(input.internshipExp / 12, 1) * 100,
    aptitudeScore: input.aptitudeScore,
  };

  const factors = [
    { name: "CGPA", value: normalized.cgpa, weight: weights.cgpa, contribution: normalized.cgpa * weights.cgpa },
    { name: "Skills Score", value: normalized.skillsScore, weight: weights.skillsScore, contribution: normalized.skillsScore * weights.skillsScore },
    { name: "Certifications", value: normalized.certifications, weight: weights.certifications, contribution: normalized.certifications * weights.certifications },
    { name: "Internship Exp", value: normalized.internshipExp, weight: weights.internshipExp, contribution: normalized.internshipExp * weights.internshipExp },
    { name: "Aptitude Score", value: normalized.aptitudeScore, weight: weights.aptitudeScore, contribution: normalized.aptitudeScore * weights.aptitudeScore },
  ];

  const probability = Math.min(100, Math.round(factors.reduce((sum, f) => sum + f.contribution, 0) * 10) / 10);

  let recommendation: string;
  if (probability >= 80) recommendation = "Excellent placement prospects. Focus on interview preparation.";
  else if (probability >= 60) recommendation = "Good chances. Improve weak areas and gain more certifications.";
  else if (probability >= 40) recommendation = "Moderate chances. Significant improvement needed in multiple areas.";
  else recommendation = "Needs attention. Focus on building skills, internships, and certifications.";

  return { probability, factors, recommendation };
}


// ===== Skill Gap Analysis =====

export const domainSkills: Record<string, string[]> = {
  "AI/ML": ["Python", "TensorFlow", "PyTorch", "Scikit-learn", "NLP", "Computer Vision", "Deep Learning", "Statistics", "Pandas", "NumPy"],
  "Web Development": ["React", "Node.js", "TypeScript", "HTML/CSS", "REST API", "GraphQL", "MongoDB", "PostgreSQL", "Git", "Docker"],
  "Cloud Computing": ["AWS", "Azure", "GCP", "Docker", "Kubernetes", "Terraform", "CI/CD", "Linux", "Networking", "Serverless"],
  "Cybersecurity": ["Network Security", "Ethical Hacking", "Cryptography", "SIEM", "Penetration Testing", "Firewall", "Linux", "Python", "Incident Response", "Compliance"],
};

export interface SkillGapResult {
  domain: string;
  matchPercentage: number;
  matchedSkills: string[];
  missingSkills: string[];
  roadmap: { skill: string; priority: "High" | "Medium" | "Low"; resource: string }[];
}

export function analyzeSkillGap(studentSkills: string[], domain: string): SkillGapResult {
  const required = domainSkills[domain] || [];
  const normalizedStudent = studentSkills.map(s => s.toLowerCase().trim());

  const matchedSkills = required.filter(s => normalizedStudent.includes(s.toLowerCase()));
  const missingSkills = required.filter(s => !normalizedStudent.includes(s.toLowerCase()));

  const matchPercentage = required.length > 0 ? Math.round((matchedSkills.length / required.length) * 100) : 0;

  const roadmap = missingSkills.map((skill, i) => ({
    skill,
    priority: (i < 3 ? "High" : i < 6 ? "Medium" : "Low") as "High" | "Medium" | "Low",
    resource: `Search for "${skill} tutorial" on Coursera, Udemy, or YouTube`,
  }));

  return { domain, matchPercentage, matchedSkills, missingSkills, roadmap };
}


// ===== Resume Scoring =====

export interface ResumeAnalysis {
  totalScore: number;
  sections: { name: string; found: boolean; score: number; maxScore: number }[];
  detectedSkills: string[];
  suggestions: string[];
}

export function analyzeResume(text: string): ResumeAnalysis {
  const lower = text.toLowerCase();

  const sections = [
    { name: "Contact Information", keywords: ["email", "phone", "linkedin", "@"], maxScore: 10 },
    { name: "Education", keywords: ["education", "university", "college", "degree", "b.tech", "b.e", "m.tech"], maxScore: 15 },
    { name: "Experience", keywords: ["experience", "worked", "intern", "company", "role"], maxScore: 20 },
    { name: "Skills", keywords: ["skills", "technologies", "tools", "languages", "proficient"], maxScore: 20 },
    { name: "Projects", keywords: ["project", "developed", "built", "created", "implemented"], maxScore: 20 },
    { name: "Certifications", keywords: ["certification", "certified", "certificate", "coursera", "udemy"], maxScore: 10 },
    { name: "Achievements", keywords: ["achievement", "award", "hackathon", "winner", "rank"], maxScore: 5 },
  ];

  const analyzedSections = sections.map(section => {
    const found = section.keywords.some(kw => lower.includes(kw));
    return { name: section.name, found, score: found ? section.maxScore : 0, maxScore: section.maxScore };
  });

  const allSkillKeywords = Object.values(domainSkills).flat();
  const detectedSkills = [...new Set(allSkillKeywords.filter(skill => lower.includes(skill.toLowerCase())))];

  const totalScore = analyzedSections.reduce((sum, s) => sum + s.score, 0);

  const suggestions: string[] = [];
  analyzedSections.forEach(s => {
    if (!s.found) suggestions.push(`Add a "${s.name}" section to strengthen your resume.`);
  });
  if (detectedSkills.length < 5) suggestions.push("Include more technical skills relevant to your target domain.");
  if (text.length < 300) suggestions.push("Your resume appears too short. Add more details about your experience and projects.");

  return { totalScore, sections: analyzedSections, detectedSkills, suggestions };
}


// ===== Trend Data (Simulated) =====

export interface TrendData {
  domain: string;
  demand: number[];   // monthly demand over 12 months
  avgSalary: number;
  growthRate: number;
  topCompanies: string[];
}

export function getHiringTrends(): TrendData[] {
  return [
    {
      domain: "AI/ML",
      demand: [120, 135, 150, 170, 190, 210, 240, 260, 280, 300, 320, 350],
      avgSalary: 1200000,
      growthRate: 42,
      topCompanies: ["Google", "Microsoft", "Amazon", "Meta", "NVIDIA"],
    },
    {
      domain: "Web Development",
      demand: [200, 210, 220, 230, 240, 250, 260, 270, 280, 290, 300, 310],
      avgSalary: 800000,
      growthRate: 25,
      topCompanies: ["TCS", "Infosys", "Wipro", "Accenture", "HCL"],
    },
    {
      domain: "Cloud Computing",
      demand: [100, 115, 130, 145, 165, 185, 200, 220, 240, 260, 280, 300],
      avgSalary: 1100000,
      growthRate: 38,
      topCompanies: ["AWS", "Azure", "Google Cloud", "IBM", "Oracle"],
    },
    {
      domain: "Cybersecurity",
      demand: [80, 95, 110, 130, 150, 170, 195, 220, 245, 270, 290, 320],
      avgSalary: 1000000,
      growthRate: 35,
      topCompanies: ["Palo Alto", "CrowdStrike", "Fortinet", "Cisco", "Deloitte"],
    },
  ];
}

// ===== Mock Student Data =====

export interface Student {
  id: string;
  name: string;
  department: string;
  cgpa: number;
  attendance: number;
  projectScore: number;
  codingRating: number;
  internshipCount: number;
  skillsScore: number;
  certifications: number;
  aptitudeScore: number;
  skills: string[];
}

export function generateMockStudents(count = 50): Student[] {
  const departments = ["CSE", "IT", "ECE", "EEE", "MECH"];
  const firstNames = ["Aarav", "Priya", "Rohan", "Sneha", "Vikram", "Ananya", "Karthik", "Divya", "Arjun", "Meera", "Rahul", "Pooja", "Aditya", "Kavya", "Nikhil", "Riya", "Siddharth", "Nisha", "Varun", "Ishika"];
  const lastNames = ["Sharma", "Patel", "Kumar", "Singh", "Reddy", "Gupta", "Joshi", "Nair", "Rao", "Das"];
  const allSkills = Object.values(domainSkills).flat();

  return Array.from({ length: count }, (_, i) => {
    const rand = (min: number, max: number) => Math.round((Math.random() * (max - min) + min) * 10) / 10;
    const skillCount = Math.floor(Math.random() * 8) + 2;
    const shuffled = [...allSkills].sort(() => Math.random() - 0.5);

    return {
      id: `STU${String(i + 1).padStart(4, "0")}`,
      name: `${firstNames[i % firstNames.length]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`,
      department: departments[Math.floor(Math.random() * departments.length)],
      cgpa: rand(4, 10),
      attendance: rand(50, 100),
      projectScore: rand(30, 100),
      codingRating: rand(2, 10),
      internshipCount: Math.floor(Math.random() * 4),
      skillsScore: rand(30, 100),
      certifications: Math.floor(Math.random() * 6),
      aptitudeScore: rand(30, 100),
      skills: shuffled.slice(0, skillCount),
    };
  });
}
