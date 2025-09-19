// src/GuidancePage.jsx
import React, { useState } from "react";
import ProfileSetup from "./ProfileSetup";
import QuizMedical from "./QuizMedical";
import QuizNonMedical from "./QuizNonMedical";
import QuizArts from "./QuizArts";
import QuizCommerce from "./QuizCommerce";
import QuizBoth from "./QuizBoth";

/**
 * GuidancePage orchestrates:
 *  - profile setup (if needed)
 *  - stream selection based on education level
 *  - rendering the right stream quiz
 *  - showing results / suggestions
 */
export default function GuidancePage({ profile: initialProfile }) {
  const [profile, setProfile] = useState(initialProfile || null);
  const [step, setStep] = useState(initialProfile ? "choose-stream" : "profile");
  const [stream, setStream] = useState(null);
  const [quizResult, setQuizResult] = useState(null);

  const streams = [
    { id: "medical", label: "Medical" },
    { id: "non_medical", label: "Non-Medical (PCM)" },
    { id: "arts", label: "Arts / Humanities" },
    { id: "commerce", label: "Commerce" },
    { id: "both", label: "Combined / Vocational" },
  ];

  function handleProfileSubmit(p) {
    setProfile(p);
    setStep("choose-stream");
  }

  function chooseStream(id) {
    setStream(id);
    setQuizResult(null);
    setStep("quiz");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function onQuizComplete(result) {
    setQuizResult(result);
    setStep("result");
  }

  function backToChoose() {
    setQuizResult(null);
    setStep("choose-stream");
  }

  return (
    <section className="min-h-screen py-12 px-4 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-purple-700 mb-6">Personalized Guidance</h1>

        {step === "profile" && (
          <div className="bg-white p-6 rounded-2xl shadow">
            <p className="mb-4 text-gray-700">We need a quick profile before suggesting streams.</p>
            <ProfileSetup onSubmit={handleProfileSubmit} />
          </div>
        )}

        {step === "choose-stream" && profile && (
          <div className="bg-white p-6 rounded-2xl shadow space-y-4">
            <div>
              <p className="text-gray-700">Hello, <strong>{profile.name || "Student"}</strong> — Education: <strong>{profile.education}</strong></p>
              <p className="text-sm text-gray-500 mt-1">Choose which stream you'd like to explore — we'll run a tailored quiz next.</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mt-4">
              {streams.map(s => (
                <button
                  key={s.id}
                  onClick={() => chooseStream(s.id)}
                  className="text-left p-4 rounded-xl border hover:shadow-md transition bg-gradient-to-r from-white to-gray-50 flex justify-between items-center"
                >
                  <div>
                    <div className="font-semibold text-gray-800">{s.label}</div>
                    <div className="text-xs text-gray-500">Take the {s.label} stream quiz</div>
                  </div>
                  <div className="text-indigo-600 font-bold">Start →</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === "quiz" && stream && (
          <div className="mt-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">{streams.find(s => s.id === stream)?.label} — Quiz</h2>
              <button onClick={backToChoose} className="text-sm text-gray-500 hover:underline">Change stream</button>
            </div>

            {stream === "medical" && <QuizMedical onComplete={onQuizComplete} profile={profile} />}
            {stream === "non_medical" && <QuizNonMedical onComplete={onQuizComplete} profile={profile} />}
            {stream === "arts" && <QuizArts onComplete={onQuizComplete} profile={profile} />}
            {stream === "commerce" && <QuizCommerce onComplete={onQuizComplete} profile={profile} />}
            {stream === "both" && <QuizBoth onComplete={onQuizComplete} profile={profile} />}
          </div>
        )}

        {step === "result" && quizResult && (
          <div className="bg-white rounded-2xl shadow p-6 mt-6">
            <h3 className="text-2xl font-semibold text-purple-700 mb-3">Your Guidance Summary</h3>

            <p className="text-gray-700 mb-3">Profile: <strong>{profile.name}</strong> • Education: <strong>{profile.education}</strong></p>

            {quizResult.scores && (
              <div className="mb-4">
                <h4 className="font-medium">Scores</h4>
                <div className="flex gap-2 mt-2 flex-wrap">
                  {Object.entries(quizResult.scores).map(([k,v]) => (
                    <div key={k} className="px-3 py-1 bg-gray-100 rounded-full text-sm">{k}: {v}</div>
                  ))}
                </div>
              </div>
            )}

            {quizResult.recommended && quizResult.recommended.length > 0 && (
              <div className="mb-4">
                <h4 className="font-medium">Recommended paths</h4>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  {quizResult.recommended.map((r, i) => (
                    <li key={i}>
                      <strong>{r.title || r.name}</strong> — <span className="text-sm text-gray-600">{r.category}</span>
                      <div className="text-xs text-gray-500 mt-1">{r.description || r.summary || ""}</div>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-6 flex gap-3">
              <button onClick={() => setStep("choose-stream")} className="px-4 py-2 bg-indigo-600 text-white rounded-lg">Try another stream</button>
              <button onClick={() => window.scrollTo({top:0,behavior:"smooth"})} className="px-4 py-2 border rounded-lg">Back to top</button>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
