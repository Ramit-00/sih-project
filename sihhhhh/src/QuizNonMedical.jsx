// src/QuizNonMedical.jsx
import React from "react";
import QuizTemplate from "./QuizTemplate";

const questions = [
  { id:1, question:"Do you enjoy solving physics and math problems?", options:[
    { text:"Yes, I love math/physics", category:"NonMedical", score:2 },
    { text:"Somewhat", category:"Both", score:1 },
    { text:"No, I prefer creative work", category:"Arts", score:0 },
    { text:"I prefer business thinking", category:"Commerce", score:0 },
  ]},
  { id:2, question:"Do you enjoy programming or building software?", options:[
    { text:"Yes, coding excites me", category:"NonMedical", score:2 },
    { text:"I like data analysis too", category:"Both", score:1 },
    { text:"No, I like designing", category:"Arts", score:0 },
    { text:"I prefer management", category:"Commerce", score:0 },
  ]},
  { id:3, question:"Do you like hands-on experiments and engineering projects?", options:[
    { text:"Yes", category:"NonMedical", score:2 },
    { text:"Some lab work interests me", category:"Both", score:1 },
    { text:"I prefer workshops in arts", category:"Arts", score:0 },
    { text:"I prefer internships in business", category:"Commerce", score:0 },
  ]},
  { id:4, question:"Would you enjoy designing algorithms or systems?", options:[
    { text:"Yes", category:"NonMedical", score:2 },
    { text:"I enjoy analyzing systems", category:"Both", score:1 },
    { text:"No", category:"Arts", score:0 },
    { text:"I prefer business systems", category:"Commerce", score:1 },
  ]},
  { id:5, question:"Do you like math-heavy subjects?", options:[
    { text:"Yes", category:"NonMedical", score:2 },
    { text:"Sometimes", category:"Both", score:1 },
    { text:"Not really", category:"Arts", score:0 },
    { text:"Neutral", category:"Commerce", score:0 },
  ]},
  { id:6, question:"Do you enjoy debugging or solving technical puzzles?", options:[
    { text:"Yes", category:"NonMedical", score:2 },
    { text:"Yes, with data", category:"Both", score:1 },
    { text:"No", category:"Arts", score:0 },
    { text:"Prefer business challenges", category:"Commerce", score:0 },
  ]},
  { id:7, question:"Would you consider careers like Engineering, CS, or Architecture?", options:[
    { text:"Yes", category:"NonMedical", score:2 },
    { text:"Maybe research in both fields", category:"Both", score:1 },
    { text:"No", category:"Arts", score:0 },
    { text:"No", category:"Commerce", score:0 },
  ]},
  { id:8, question:"Do you like building devices, robots or apps?", options:[
    { text:"Yes, very much", category:"NonMedical", score:2 },
    { text:"I like data-driven apps", category:"Both", score:1 },
    { text:"I prefer visual media", category:"Arts", score:0 },
    { text:"I prefer business apps", category:"Commerce", score:0 },
  ]},
  { id:9, question:"Do you enjoy math competitions or coding contests?", options:[
    { text:"Yes", category:"NonMedical", score:2 },
    { text:"I enjoy data hackathons", category:"Both", score:1 },
    { text:"I enjoy creative contests", category:"Arts", score:0 },
    { text:"I enjoy business cases", category:"Commerce", score:0 },
  ]},
  { id:10, question:"Are you comfortable with technical coursework and labs?", options:[
    { text:"Yes", category:"NonMedical", score:2 },
    { text:"Sometimes", category:"Both", score:1 },
    { text:"Prefer creative projects", category:"Arts", score:0 },
    { text:"Prefer internships", category:"Commerce", score:0 },
  ]},
  { id:11, question:"Do you enjoy structured problem solving and algorithms?", options:[
    { text:"Yes", category:"NonMedical", score:2 },
    { text:"I enjoy data algorithms", category:"Both", score:1 },
    { text:"No", category:"Arts", score:0 },
    { text:"Neutral", category:"Commerce", score:0 },
  ]},
  { id:12, question:"What excites you: circuits, code or machines?", options:[
    { text:"Circuits & machines", category:"NonMedical", score:2 },
    { text:"Coding & AI", category:"Both", score:1 },
    { text:"Creative media", category:"Arts", score:0 },
    { text:"Business systems", category:"Commerce", score:0 },
  ]},
  { id:13, question:"Do you like maths more than biology?", options:[
    { text:"Yes", category:"NonMedical", score:2 },
    { text:"Depends", category:"Both", score:1 },
    { text:"No", category:"Arts", score:0 },
    { text:"Neutral", category:"Commerce", score:0 },
  ]},
  { id:14, question:"Would you enjoy internships in tech companies?", options:[
    { text:"Yes", category:"NonMedical", score:2 },
    { text:"Maybe data roles", category:"Both", score:1 },
    { text:"No", category:"Arts", score:0 },
    { text:"Prefer business internships", category:"Commerce", score:0 },
  ]},
  { id:15, question:"Do you enjoy designing systems that scale?", options:[
    { text:"Yes", category:"NonMedical", score:2 },
    { text:"I like scalable data systems", category:"Both", score:1 },
    { text:"No", category:"Arts", score:0 },
    { text:"Neutral", category:"Commerce", score:0 },
  ]},
];

const mockCareers = [
  { title:"Software Engineer", category:"NonMedical", description:"Development, algorithms, systems." },
  { title:"Civil/Mechanical Engineer", category:"NonMedical", description:"Design and build infrastructure." },
  { title:"AI/ML Researcher", category:"Both", description:"Data-driven engineering work." },
];

export default function QuizNonMedical({ onComplete }) {
  return <QuizTemplate questions={questions} careers={mockCareers} onComplete={onComplete} />;
}
