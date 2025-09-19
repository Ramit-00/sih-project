// src/QuizMedical.jsx
import React from "react";
import QuizTemplate from "./QuizTemplate";

/**
 * Medical stream quiz (15 questions)
 * categories used: Medical, NonMedical, Arts, Commerce, Both
 */
const questions = [
  { id:1, question: "Do you enjoy learning about the human body and biology?", options:[
    { text:"Yes, fascinated", category:"Medical", score:2 },
    { text:"Somewhat, but prefer tech", category:"NonMedical", score:1 },
    { text:"Prefer creative subjects", category:"Arts", score:0 },
    { text:"Interested in business side", category:"Commerce", score:0 },
  ]},
  { id:2, question: "Do you enjoy lab work and experiments?", options:[
    { text:"Yes, I like lab practicals", category:"Medical", score:2 },
    { text:"Yes, but more chemistry/physics", category:"NonMedical", score:1 },
    { text:"No, I prefer drawing/writing", category:"Arts", score:0 },
    { text:"I prefer calculations", category:"Commerce", score:0 },
  ]},
  { id:3, question: "Are you comfortable with long study hours and memorization?", options:[
    { text:"Yes, I can persist", category:"Medical", score:2 },
    { text:"I prefer logical problem solving", category:"NonMedical", score:1 },
    { text:"No, I prefer creative projects", category:"Arts", score:0 },
    { text:"I like structured study", category:"Commerce", score:1 },
  ]},
  { id:4, question: "Do you enjoy helping people directly (care, counseling)?", options:[
    { text:"Yes, very much", category:"Medical", score:2 },
    { text:"Sometimes", category:"Both", score:1 },
    { text:"I prefer indirect help (policy, research)", category:"Arts", score:0 },
    { text:"I prefer business solutions", category:"Commerce", score:0 },
  ]},
  { id:5, question: "Do you like organic chemistry/biochemistry topics?", options:[
    { text:"Yes", category:"Medical", score:2 },
    { text:"I like inorganic/physics", category:"NonMedical", score:1 },
    { text:"Not really", category:"Arts", score:0 },
    { text:"Neutral", category:"Commerce", score:0 },
  ]},
  { id:6, question: "Would you enjoy clinical internships and hospital rotations?", options:[
    { text:"Absolutely", category:"Medical", score:2 },
    { text:"Maybe research internships", category:"Both", score:1 },
    { text:"No", category:"Arts", score:0 },
    { text:"No", category:"Commerce", score:0 },
  ]},
  { id:7, question: "Are you comfortable with high responsibility and pressure?", options:[
    { text:"Yes", category:"Medical", score:2 },
    { text:"Sometimes", category:"NonMedical", score:1 },
    { text:"Prefer low-pressure creative work", category:"Arts", score:0 },
    { text:"Prefer business pressure", category:"Commerce", score:1 },
  ]},
  { id:8, question: "Do you enjoy detailed observation and diagnostics?", options:[
    { text:"Yes", category:"Medical", score:2 },
    { text:"Yes, in technical systems", category:"NonMedical", score:1 },
    { text:"No, prefer big-picture creativity", category:"Arts", score:0 },
    { text:"Prefer quantitative detail", category:"Commerce", score:1 },
  ]},
  { id:9, question: "Do you enjoy biology competitions or Olympiads?", options:[
    { text:"Yes", category:"Medical", score:2 },
    { text:"Prefer physics/math olympiads", category:"NonMedical", score:1 },
    { text:"Prefer arts contests", category:"Arts", score:0 },
    { text:"Prefer business case competitions", category:"Commerce", score:0 },
  ]},
  { id:10, question: "Would you be happy to pursue careers like Doctor, Researcher, Pharmacist?", options:[
    { text:"Yes", category:"Medical", score:2 },
    { text:"Maybe research engineering", category:"NonMedical", score:1 },
    { text:"No", category:"Arts", score:0 },
    { text:"Not sure", category:"Commerce", score:0 },
  ]},
  { id:11, question: "Do you like reading medical case studies and papers?", options:[
    { text:"Yes", category:"Medical", score:2 },
    { text:"Occasionally", category:"Both", score:1 },
    { text:"Prefer narrative/creative reading", category:"Arts", score:0 },
    { text:"Prefer business articles", category:"Commerce", score:0 },
  ]},
  { id:12, question: "Are you patient and empathetic with people?", options:[
    { text:"Yes, very", category:"Medical", score:2 },
    { text:"Somewhat", category:"Both", score:1 },
    { text:"I prefer objective roles", category:"NonMedical", score:0 },
    { text:"Prefer advisory roles", category:"Commerce", score:0 },
  ]},
  { id:13, question: "Do you enjoy field work like visits, surveys, health camps?", options:[
    { text:"Yes", category:"Medical", score:2 },
    { text:"Yes, research field work", category:"Both", score:1 },
    { text:"Prefer creative events", category:"Arts", score:0 },
    { text:"Prefer corporate visits", category:"Commerce", score:0 },
  ]},
  { id:14, question: "Do you prefer biological sciences over mathematics?", options:[
    { text:"Yes", category:"Medical", score:2 },
    { text:"No, I prefer math/physics", category:"NonMedical", score:1 },
    { text:"I prefer arts", category:"Arts", score:0 },
    { text:"Neutral", category:"Commerce", score:0 },
  ]},
  { id:15, question: "Are you motivated by saving lives or improving healthcare?", options:[
    { text:"Yes, strongly", category:"Medical", score:2 },
    { text:"Interested in tech solutions for healthcare", category:"Both", score:1 },
    { text:"Prefer cultural impact", category:"Arts", score:0 },
    { text:"Prefer economic impact", category:"Commerce", score:0 },
  ]},
];

const mockCareers = [
  { title: "Doctor (MBBS)", category: "Medical", description: "Clinical practice, hospitals, specialist paths." },
  { title: "Pharmacist", category: "Medical", description: "Drugs, formulation, pharmacy practice." },
  { title: "Medical Researcher", category: "Both", description: "Lab research, public health studies." },
];

export default function QuizMedical({ onComplete }) {
  return <QuizTemplate questions={questions} careers={mockCareers} onComplete={onComplete} />;
}
