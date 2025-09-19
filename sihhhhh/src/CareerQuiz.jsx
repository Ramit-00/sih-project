// src/CareerQuiz.jsx
import React, { useState } from "react";

export default function CareerQuiz({ careers }) {
  const questions = [
    { id: 1, question: "Which activity do you enjoy the most?", options: [
      { text: "Coding a new app", category: "Tech", score: 2 },
      { text: "Analyzing data", category: "Data", score: 2 },
      { text: "Designing user interfaces", category: "Design", score: 2 },
      { text: "Planning a project", category: "Product", score: 2 },
    ]},
    { id: 2, question: "Which subject excites you the most?", options: [
      { text: "Computer Science", category: "Tech", score: 2 },
      { text: "Mathematics & Statistics", category: "Data", score: 2 },
      { text: "Art & Design", category: "Design", score: 2 },
      { text: "Business & Management", category: "Product", score: 2 },
    ]},
    { id: 3, question: "Which tool would you prefer to work with?", options: [
      { text: "VS Code / IDEs", category: "Tech", score: 2 },
      { text: "Python / R / Excel", category: "Data", score: 2 },
      { text: "Figma / Sketch", category: "Design", score: 2 },
      { text: "Roadmaps / Jira", category: "Product", score: 2 },
    ]},
    { id: 4, question: "Do you enjoy problem-solving challenges?", options: [
      { text: "Yes, very much", category: "Tech", score: 2 },
      { text: "Yes, with numbers & data", category: "Data", score: 2 },
      { text: "Yes, creatively", category: "Design", score: 2 },
      { text: "Yes, organizing & planning", category: "Product", score: 2 },
    ]},
    { id: 5, question: "Which environment do you prefer?", options: [
      { text: "Tech labs / IT offices", category: "Tech", score: 2 },
      { text: "Data analysis / Research centers", category: "Data", score: 2 },
      { text: "Creative studios / Design labs", category: "Design", score: 2 },
      { text: "Corporate / Project offices", category: "Product", score: 2 },
    ]},
    { id: 6, question: "What motivates you most?", options: [
      { text: "Building software/products", category: "Tech", score: 2 },
      { text: "Discovering patterns & insights", category: "Data", score: 2 },
      { text: "Creating appealing designs", category: "Design", score: 2 },
      { text: "Leading teams & projects", category: "Product", score: 2 },
    ]},
    { id: 7, question: "Pick your favorite activity:", options: [
      { text: "Debugging / Programming", category: "Tech", score: 2 },
      { text: "Data visualization / Statistics", category: "Data", score: 2 },
      { text: "Sketching / Prototyping", category: "Design", score: 2 },
      { text: "Project scheduling / Planning", category: "Product", score: 2 },
    ]},
    { id: 8, question: "What type of problems do you enjoy solving?", options: [
      { text: "Technical / Coding", category: "Tech", score: 2 },
      { text: "Quantitative / Analytical", category: "Data", score: 2 },
      { text: "Creative / Aesthetic", category: "Design", score: 2 },
      { text: "Organizational / Managerial", category: "Product", score: 2 },
    ]},
    { id: 9, question: "How do you approach tasks?", options: [
      { text: "Write code and test", category: "Tech", score: 2 },
      { text: "Analyze & interpret data", category: "Data", score: 2 },
      { text: "Brainstorm & sketch", category: "Design", score: 2 },
      { text: "Plan & coordinate actions", category: "Product", score: 2 },
    ]},
    { id: 10, question: "Which of these do you enjoy most?", options: [
      { text: "Developing apps", category: "Tech", score: 2 },
      { text: "Performing data analysis", category: "Data", score: 2 },
      { text: "Creating designs / graphics", category: "Design", score: 2 },
      { text: "Organizing events / projects", category: "Product", score: 2 },
    ]},
    { id: 11, question: "Preferred learning style?", options: [
      { text: "Hands-on coding", category: "Tech", score: 2 },
      { text: "Mathematical & logical reasoning", category: "Data", score: 2 },
      { text: "Visual & creative projects", category: "Design", score: 2 },
      { text: "Strategic planning & management", category: "Product", score: 2 },
    ]},
    { id: 12, question: "Which role excites you?", options: [
      { text: "Software Engineer", category: "Tech", score: 2 },
      { text: "Data Analyst", category: "Data", score: 2 },
      { text: "UI/UX Designer", category: "Design", score: 2 },
      { text: "Product Manager", category: "Product", score: 2 },
    ]},
    { id: 13, question: "How do you spend your free time?", options: [
      { text: "Programming / Tech projects", category: "Tech", score: 2 },
      { text: "Solving puzzles / Analyzing stats", category: "Data", score: 2 },
      { text: "Drawing / Designing", category: "Design", score: 2 },
      { text: "Organizing activities / Teams", category: "Product", score: 2 },
    ]},
    { id: 14, question: "Choose a project to work on:", options: [
      { text: "Build a mobile app", category: "Tech", score: 2 },
      { text: "Analyze sales data", category: "Data", score: 2 },
      { text: "Design a website interface", category: "Design", score: 2 },
      { text: "Plan a product launch", category: "Product", score: 2 },
    ]},
    { id: 15, question: "Which skill excites you most?", options: [
      { text: "Programming", category: "Tech", score: 2 },
      { text: "Data analytics", category: "Data", score: 2 },
      { text: "Creative designing", category: "Design", score: 2 },
      { text: "Team & project management", category: "Product", score: 2 },
    ]},
  ];

  const [answers, setAnswers] = useState({});
  const [interests, setInterests] = useState([]);
  const [result, setResult] = useState(null);

  const interestOptions = ["Tech", "Data", "Design", "Product"];

  const handleAnswer = (qId, category, score) => {
    setAnswers({ ...answers, [qId]: { category, score } });
  };

  const handleInterestChange = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      setInterests([...interests, value]);
    } else {
      setInterests(interests.filter((i) => i !== value));
    }
  };

  const calculateResult = () => {
    const scores = { Tech: 0, Data: 0, Design: 0, Product: 0 };
    Object.values(answers).forEach((a) => {
      scores[a.category] += a.score;
    });

    interests.forEach((i) => {
      scores[i] += 1;
    });

    const maxScore = Math.max(...Object.values(scores));
    const compatibleCategories = Object.keys(scores).filter(
      (cat) => scores[cat] === maxScore
    );

    const recommended = careers.filter((c) =>
      compatibleCategories.includes(c.category)
    );

    setResult({ scores, recommended });
  };

  return (
    <section className="min-h-screen bg-gradient-to-b from-purple-50 via-pink-50 to-yellow-50 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-purple-700 mb-8">
          Career Compatibility Quiz
        </h2>
        <p className="text-center text-gray-600 mb-10">
          Answer the questions and select your interests to find out which career suits you best.
        </p>

        {/* Quiz Questions */}
        <div className="space-y-6">
          {questions.map((q) => (
            <div key={q.id} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition">
              <p className="font-semibold text-lg mb-3">{q.id}. {q.question}</p>
              <div className="grid sm:grid-cols-2 gap-3">
                {q.options.map((opt, idx) => (
                  <button
                    key={idx}
                    className={`py-2 px-4 rounded-xl border transition font-medium hover:bg-purple-100 
                      ${answers[q.id]?.category === opt.category ? "bg-purple-200 border-purple-400" : "border-gray-300"}`}
                    onClick={() => handleAnswer(q.id, opt.category, opt.score)}
                  >
                    {opt.text}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Interests */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mt-10">
          <h3 className="text-xl font-semibold mb-4">Select Your Interests</h3>
          <div className="flex flex-wrap gap-4">
            {interestOptions.map((i) => (
              <label key={i} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  value={i}
                  checked={interests.includes(i)}
                  onChange={handleInterestChange}
                  className="w-5 h-5 accent-purple-600"
                />
                <span className="font-medium text-gray-700">{i}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="text-center mt-8">
          <button
            onClick={calculateResult}
            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-2xl font-bold text-lg hover:opacity-90 transition"
          >
            See Recommended Careers
          </button>
        </div>

        {/* Results */}
        {result && (
          <div className="bg-white rounded-2xl shadow-lg p-6 mt-10">
            <h3 className="text-2xl font-semibold mb-4 text-purple-700">Recommended Careers</h3>
            {result.recommended.length > 0 ? (
              <ul className="list-disc list-inside space-y-2">
                {result.recommended.map((c) => (
                  <li key={c.id}>
                    <strong>{c.title}</strong> ({c.category})
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-600">No suitable careers found. Try answering differently.</p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
