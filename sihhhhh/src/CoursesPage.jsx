// src/CoursesPage.jsx
import React, { useState } from "react";

export const coursesData = [   // <-- add export here
  {
    name: "Engineering",
    category: "Science",
    description: "Learn to design, build, and maintain machines, structures, and systems.",
    skills: ["Problem Solving", "Mathematics", "Programming", "Design Thinking"],
    opportunities: "Software Developer, Civil Engineer, Mechanical Engineer, Electrical Engineer",
    duration: "4-5 years",
    prerequisites: "Math and Physics at high school level",
  },
  {
    name: "Medicine",
    category: "Science",
    description: "Study human biology, diseases, and how to treat patients.",
    skills: ["Biology", "Chemistry", "Critical Thinking", "Compassion"],
    opportunities: "Doctor, Surgeon, Researcher, Healthcare Consultant",
    duration: "5-6 years",
    prerequisites: "Biology and Chemistry at high school level",
  },
  {
    name: "Pharmacy",
    category: "Science",
    description: "Study drugs, chemicals, and patient care.",
    skills: ["Chemistry", "Biology", "Attention to Detail", "Research"],
    opportunities: "Pharmacist, Research Scientist, Medical Sales",
    duration: "4-5 years",
    prerequisites: "Biology and Chemistry",
  },
  {
    name: "Computer Science",
    category: "Science",
    description: "Learn programming, algorithms, and software development.",
    skills: ["Programming", "Problem Solving", "Algorithms", "Data Structures"],
    opportunities: "Software Engineer, Data Scientist, AI Specialist",
    duration: "3-4 years",
    prerequisites: "Math at high school level",
  },
  {
    name: "AI & Data Science",
    category: "Science",
    description: "Learn AI, machine learning, and data analysis to solve problems.",
    skills: ["Python", "Statistics", "Machine Learning", "Problem Solving"],
    opportunities: "Data Scientist, ML Engineer, AI Researcher",
    duration: "3-4 years",
    prerequisites: "Math and programming basics",
  },
  {
    name: "Business",
    category: "Commerce",
    description: "Learn to manage companies, resources, and business operations.",
    skills: ["Management", "Leadership", "Accounting", "Marketing"],
    opportunities: "Business Analyst, Manager, Entrepreneur, Consultant",
    duration: "3-4 years",
    prerequisites: "High school completion",
  },
  {
    name: "Finance",
    category: "Commerce",
    description: "Understand money management, investments, and financial markets.",
    skills: ["Accounting", "Economics", "Analytical Skills", "Mathematics"],
    opportunities: "Financial Analyst, Investment Banker, Accountant, Auditor",
    duration: "3-4 years",
    prerequisites: "Basic Math skills",
  },
  {
    name: "Accounting",
    category: "Commerce",
    description: "Learn bookkeeping, taxes, and financial reporting.",
    skills: ["Attention to Detail", "Mathematics", "Organization", "Software"],
    opportunities: "Accountant, Auditor, Tax Consultant, Financial Advisor",
    duration: "3-4 years",
    prerequisites: "Basic Math skills",
  },
  {
    name: "Economics",
    category: "Commerce",
    description: "Study production, consumption, and wealth distribution.",
    skills: ["Math", "Analytical Thinking", "Statistics", "Research"],
    opportunities: "Economist, Analyst, Researcher, Policy Advisor",
    duration: "3-4 years",
    prerequisites: "Basic Math skills",
  },
  {
    name: "Humanities",
    category: "Arts",
    description: "Study human society, culture, and history.",
    skills: ["Critical Thinking", "Writing", "Research", "Communication"],
    opportunities: "Historian, Social Worker, Teacher, Anthropologist",
    duration: "3-4 years",
    prerequisites: "High school completion",
  },
  {
    name: "Social Work",
    category: "Arts",
    description: "Help communities and individuals improve quality of life.",
    skills: ["Empathy", "Communication", "Problem Solving", "Organization"],
    opportunities: "Social Worker, NGO Consultant, Counselor",
    duration: "3-4 years",
    prerequisites: "High school completion",
  },
  {
    name: "Design",
    category: "Arts",
    description: "Learn creative skills for graphic, product, or UX/UI design.",
    skills: ["Creativity", "Figma/Photoshop", "Prototyping", "User Research"],
    opportunities: "UX/UI Designer, Graphic Designer, Product Designer",
    duration: "3-4 years",
    prerequisites: "Portfolio or creative aptitude",
  },
  {
    name: "Journalism",
    category: "Arts",
    description: "Learn to report, write, and communicate news effectively.",
    skills: ["Writing", "Communication", "Research", "Critical Thinking"],
    opportunities: "Reporter, Editor, Content Writer, Media Analyst",
    duration: "3-4 years",
    prerequisites: "Good command of language",
  },
  {
    name: "Animation",
    category: "Arts",
    description: "Create animated films, videos, or game graphics.",
    skills: ["Creativity", "Animation Software", "Storytelling", "Design"],
    opportunities: "Animator, Game Designer, VFX Artist, Motion Graphics Designer",
    duration: "3-4 years",
    prerequisites: "Creative portfolio",
  },
  {
    name: "Law",
    category: "Professional",
    description: "Study legal systems, rights, and regulations.",
    skills: ["Critical Thinking", "Research", "Communication", "Analytical Skills"],
    opportunities: "Lawyer, Legal Advisor, Judge, Corporate Counsel",
    duration: "5 years",
    prerequisites: "High school completion",
  },
  {
    name: "Architecture",
    category: "Professional",
    description: "Design and construct buildings and urban spaces.",
    skills: ["Creativity", "Math", "Design Tools", "Project Management"],
    opportunities: "Architect, Urban Planner, Interior Designer",
    duration: "5 years",
    prerequisites: "Math and Art at high school level",
  },
  {
    name: "Hospitality",
    category: "Professional",
    description: "Learn to manage hotels, restaurants, and events.",
    skills: ["Communication", "Management", "Customer Service", "Organization"],
    opportunities: "Hotel Manager, Event Planner, Travel Consultant",
    duration: "3-4 years",
    prerequisites: "High school completion",
  },
];

export default function CoursesSection() {
  const [activeIndex, setActiveIndex] = useState(null);

  const categoryColors = {
    Science: "bg-green-100 text-green-800",
    Commerce: "bg-yellow-100 text-yellow-800",
    Arts: "bg-pink-100 text-pink-800",
    Professional: "bg-blue-100 text-blue-800",
  };

  return (
    <section className="py-16 px-6 bg-gradient-to-b from-gray-50 to-white">
      <h2 className="text-4xl font-bold text-center mb-4 text-purple-700">
        Explore Courses & Opportunities
      </h2>
      <p className="text-center text-gray-600 mb-12 text-lg">
        Click on a course card to see its description, skills required, future opportunities, and more.
      </p>

      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {coursesData.map((course, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer transform transition duration-300 hover:scale-105 hover:shadow-2xl"
            onClick={() => setActiveIndex(activeIndex === index ? null : index)}
          >
            <div className="p-5">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-semibold text-indigo-600">{course.name}</h3>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${categoryColors[course.category]}`}
                >
                  {course.category}
                </span>
              </div>

              {activeIndex === index ? (
                <div className="mt-3 text-gray-700 text-sm space-y-2">
                  <p><strong>Description:</strong> {course.description}</p>
                  <p><strong>Key Skills:</strong> {course.skills.join(", ")}</p>
                  <p><strong>Future Opportunities:</strong> {course.opportunities}</p>
                  <p><strong>Duration:</strong> {course.duration}</p>
                  <p><strong>Prerequisites:</strong> {course.prerequisites}</p>
                </div>
              ) : (
                <p className="text-gray-400 text-sm mt-2">Click to view more →</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
