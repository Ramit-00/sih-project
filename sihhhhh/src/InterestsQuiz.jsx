import React, { useState } from "react";

export default function CareerQuiz({ careers }) {
  const questions = [
    { id: 1, question: "Which activity do you enjoy the most?", options: [
      { text: "Coding a new app", category: "Tech", score: 2 },
      { text: "Analyzing data", category: "Data", score: 2 },
      { text: "Designing user interfaces", category: "Design", score: 2 },
      { text: "Planning a project", category: "Product", score: 2 },
    ]},
    // ... include your 15 questions here
  ];

  const [answers, setAnswers] = useState({});
  const [interests, setInterests] = useState([]);
  const [result, setResult] = useState(null);

  const interestOptions = ["Tech", "Data", "Design", "Product"];

  const handleAnswer = (qId, category, score) => {
    setAnswers({ ...answers, [qId]: { category, score } });
  };

  const handleInterestChange = (value) => {
    setInterests(interests.includes(value)
      ? interests.filter(i => i !== value)
      : [...interests, value]
    );
  };

  const calculateResult = () => {
    const scores = { Tech: 0, Data: 0, Design: 0, Product: 0 };
    Object.values(answers).forEach(a => scores[a.category] += a.score);
    interests.forEach(i => scores[i] += 1);

    const maxScore = Math.max(...Object.values(scores));
    const compatibleCategories = Object.keys(scores).filter(cat => scores[cat] === maxScore);
    const recommended = careers.filter(c => compatibleCategories.includes(c.category));

    setResult({ scores, recommended });
  };

  const categoryColors = {
    Tech: "bg-purple-100 text-purple-800",
    Data: "bg-green-100 text-green-800",
    Design: "bg-pink-100 text-pink-800",
    Product: "bg-yellow-100 text-yellow-800",
  };

  return (
    <section className="min-h-screen bg-gradient-to-b from-purple-50 via-pink-50 to-yellow-50 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-purple-700 mb-6">
          Career Compatibility Quiz
        </h2>
        <p className="text-center text-gray-600 mb-10 text-lg">
          Answer the questions and select your interests to discover your best career fit.
        </p>

        {/* Quiz Questions */}
        <div className="space-y-6">
          {questions.map(q => (
            <div key={q.id} className="bg-white rounded-3xl shadow-lg p-6 hover:shadow-2xl transition transform hover:-translate-y-1">
              <div className="flex items-center justify-between mb-3">
                <span className="text-purple-600 font-bold text-xl">{q.id}</span>
                <p className="font-semibold text-lg">{q.question}</p>
              </div>
              <div className="grid sm:grid-cols-2 gap-3 mt-3">
                {q.options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(q.id, opt.category, opt.score)}
                    className={`py-2 px-4 rounded-xl border font-medium transition hover:scale-105 
                      ${answers[q.id]?.category === opt.category 
                        ? `bg-purple-200 border-purple-400` 
                        : `border-gray-300 hover:bg-purple-50`} 
                    `}
                  >
                    <span className={`px-2 py-1 rounded-full text-sm font-semibold ${categoryColors[opt.category]}`}>
                      {opt.category}
                    </span> {" "} {opt.text}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Interests */}
        <div className="bg-white rounded-3xl shadow-lg p-6 mt-10">
          <h3 className="text-xl font-semibold mb-4">Select Your Interests</h3>
          <div className="flex flex-wrap gap-3">
            {interestOptions.map(i => (
              <button
                key={i}
                onClick={() => handleInterestChange(i)}
                className={`px-4 py-2 rounded-full font-medium transition hover:scale-105
                  ${interests.includes(i)
                    ? `bg-purple-500 text-white`
                    : `bg-gray-100 text-gray-700 hover:bg-purple-100`}`}
              >
                {i}
              </button>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <div className="text-center mt-8">
          <button
            onClick={calculateResult}
            className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-3xl font-bold text-lg hover:opacity-90 transition"
          >
            See Recommended Careers
          </button>
        </div>

        {/* Result */}
        {result && (
          <div className="bg-white rounded-3xl shadow-lg p-6 mt-10">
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
