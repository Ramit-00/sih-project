// src/App.jsx
import React, { useState } from "react";
import Navbar from "./Navbar";
import ProfileSetup from "./ProfileSetup";
import GuidancePage from "./GuidancePage";
import CoursesPage, { coursesData } from "./CoursesPage";
import CareerQuiz from "./CareerQuiz";
import ContactPage from "./ContactPage";

export default function App() {
  const [page, setPage] = useState("home");
  const [profile, setProfile] = useState(null);
  const [quizResults, setQuizResults] = useState(null);

  const renderPage = () => {
    switch (page) {
      case "home":
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 text-gray-800 flex flex-col">
      {/* Hero Section */}
      <section className="flex-grow flex flex-col items-center justify-center text-center px-6 py-16">
        <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-indigo-700 via-purple-600 to-pink-500 bg-clip-text text-transparent mb-6 animate-fade-in">
          Career Guidance Portal 🎓
        </h1>
        <p className="max-w-2xl text-gray-700 mb-10 text-lg md:text-xl leading-relaxed">
          Discover streams and careers that match your <span className="font-semibold text-indigo-600">interests</span> and <span className="font-semibold text-purple-600">skills</span>.  
          Set up your profile, take fun quizzes, and get personalized recommendations 🚀
        </p>

        <div className="flex gap-6 flex-wrap justify-center">
          <button
            onClick={() => setPage("profile")}
            className="px-8 py-4 rounded-full bg-white border-2 border-indigo-500 text-indigo-700 font-semibold shadow hover:bg-indigo-50 hover:scale-105 transition-transform duration-300"
          >
            ✨ Set up Profile
          </button>

          <button
            onClick={() => setPage("guidance")}
            className="px-8 py-4 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold shadow-lg hover:scale-110 transform transition duration-300"
          >
            🎯 Find My Stream — Take Quiz
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6 grid md:grid-cols-3 gap-8 max-w-7xl mx-auto w-full">
        <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
          <h3 className="text-2xl font-bold text-indigo-700 mb-3">📘 Explore Courses</h3>
          <p className="text-gray-600 mb-4">Browse courses and future opportunities tailored to your interests.</p>
          <button onClick={() => setPage("courses")} className="mt-2 text-indigo-600 font-medium hover:underline">View Courses →</button>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
          <h3 className="text-2xl font-bold text-purple-700 mb-3">🧩 Career Quizzes</h3>
          <p className="text-gray-600 mb-4">Take engaging quizzes to discover your ideal stream and career path.</p>
          <button onClick={() => setPage("guidance")} className="mt-2 text-purple-600 font-medium hover:underline">Start Quiz →</button>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
          <h3 className="text-2xl font-bold text-pink-600 mb-3">🤝 Personal Guidance</h3>
          <p className="text-gray-600 mb-4">Get tailored suggestions and connect with career coaches after your quiz.</p>
          <button onClick={() => setPage("contact")} className="mt-2 text-pink-600 font-medium hover:underline">Contact a Coach →</button>
        </div>
      </section>
    {/* Info Section about Career Guidance */}
<section className="py-12 px-6 max-w-4xl mx-auto text-center">
  <h2 className="text-3xl font-bold text-indigo-700 mb-4">Why Use Career Guidance?</h2>
  <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
    Our <span className="font-semibold text-purple-600">Career Guidance Portal</span> helps you discover streams and careers 
    that align with your <span className="font-semibold text-indigo-600">interests</span> and <span className="font-semibold text-pink-600">skills</span>.  
    By setting up your profile and taking our engaging quizzes, you'll get personalized recommendations 
    for your ideal <span className="font-semibold text-indigo-600">academic streams</span> and 
    <span className="font-semibold text-purple-600">career paths</span>.  
    Whether you're choosing your 11th/12th stream or planning your college courses, we guide you every step of the way 🚀
  </p>
</section>

      <footer className="py-6 text-center text-sm text-gray-500 bg-gradient-to-r from-purple-50 via-pink-50 to-indigo-50">
        © {new Date().getFullYear()} Career Guidance • Built to Inspire 🌟
      </footer>
    </div>
  );


      case "profile":
        return <ProfileSetup onSubmit={(p) => { setProfile(p); setPage("guidance"); }} />;

      case "guidance":
        return <GuidancePage profile={profile} />;

      case "quiz":
        return <CareerQuiz careers={coursesData} />;

      case "courses":
        return <CoursesPage />;

      case "contact":
        return <ContactPage />;

      default:
        return <div className="p-8">Page not found</div>;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar setPage={setPage} />
      <main className="flex-grow">{renderPage()}</main>
    </div>
  );
}
