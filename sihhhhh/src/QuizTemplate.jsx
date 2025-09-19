// src/QuizTemplate.jsx
import React, { useState } from "react";

/**
 * Generic quiz component.
 * props:
 *  - questions: array of {id, question, options:[{text, category, score, hint?}]}
 *  - careers: optional array to map categories -> recommended items
 *  - onComplete(result)
 */
export default function QuizTemplate({ questions = [], careers = [], onComplete }) {
  const [answers, setAnswers] = useState({});
  const [interests, setInterests] = useState([]);

  // ✅ multiple selection allowed
  const toggleAnswer = (qId, category, score) => {
    setAnswers(prev => {
      const existing = prev[qId] || [];
      const found = existing.find(a => a.category === category);
      if (found) {
        return { ...prev, [qId]: existing.filter(a => a.category !== category) };
      } else {
        return { ...prev, [qId]: [...existing, { category, score }] };
      }
    });
  };

  const toggleInterest = (i) => {
    setInterests(prev => (prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i]));
  };

  const computeResult = () => {
    const categories = careers.length ? Array.from(new Set(careers.map(c => c.category))) : ["Medical","NonMedical","Arts","Commerce","Both"];
    const scores = {};
    categories.forEach(c => (scores[c] = 0));

    Object.values(answers).forEach(list => {
      list.forEach(a => {
        if (!scores[a.category]) scores[a.category] = 0;
        scores[a.category] += a.score;
      });
    });

    interests.forEach(i => {
      if (!scores[i]) scores[i] = 0;
      scores[i] += 1;
    });

    const max = Math.max(...Object.values(scores));
    const winners = Object.keys(scores).filter(k => scores[k] === max);
    const recommended = careers.filter(c => winners.includes(c.category));

    onComplete && onComplete({ scores, recommended });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-10 px-4 sm:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {questions.map(q => (
          <div key={q.id} className="bg-white rounded-2xl shadow-xl p-5 transition hover:shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-xs text-gray-400">Question {q.id}</div>
                <div className="font-semibold text-lg">{q.question}</div>
              </div>
            </div>

            <div className="mt-4 grid sm:grid-cols-2 gap-3">
              {q.options.map((opt, idx) => {
                const selected = (answers[q.id] || []).some(a => a.category === opt.category);
                return (
                  <button
                    key={idx}
                    onClick={() => toggleAnswer(q.id, opt.category, opt.score)}
                    className={`text-left p-3 rounded-xl border transform transition-all duration-200 
                      ${selected 
                        ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white border-transparent scale-[1.02] shadow-md" 
                        : "bg-white border-gray-200 hover:bg-indigo-50 hover:scale-[1.01]"}`
                    }
                  >
                    <div className="font-medium">{opt.text}</div>
                    {opt.hint && <div className="text-xs text-gray-500 mt-1">{opt.hint}</div>}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        <div className="bg-white rounded-2xl shadow-xl p-4">
          <div className="font-semibold mb-2">Quick interests (optional)</div>
          <div className="flex gap-2 flex-wrap">
            {["Medical","NonMedical","Arts","Commerce","Both"].map(i => (
              <button
                key={i}
                onClick={() => toggleInterest(i)}
                className={`px-3 py-1 rounded-full text-sm border transition-all duration-200 
                  ${interests.includes(i) 
                    ? "bg-indigo-600 text-white border-indigo-600 shadow-md scale-[1.05]" 
                    : "bg-white text-gray-700 hover:bg-indigo-50"}`
                }
              >
                {i}
              </button>
            ))}
          </div>
        </div>

        <div className="text-center">
          <button 
            onClick={computeResult} 
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold shadow-lg hover:scale-105 transition-transform"
          >
            Submit Quiz & See Suggestions
          </button>
        </div>
      </div>
    </div>
  );
}
