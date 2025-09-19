// src/QuizBoth.jsx
import React from "react";
import QuizTemplate from "./QuizTemplate";

const questions = [
  { id:1, question:"Do you enjoy both biology and mathematics?", options:[
    { text:"Yes", category:"Both", score:2 },
    { text:"Prefer one strongly", category:"NonMedical", score:1 },
    { text:"Prefer arts", category:"Arts", score:0 },
    { text:"Prefer business", category:"Commerce", score:0 },
  ]},
  { id:2, question:"Do you like interdisciplinary projects (bioinformatics, biotech)?", options:[
    { text:"Yes", category:"Both", score:2 },
    { text:"Sometimes", category:"NonMedical", score:1 },
    { text:"No", category:"Arts", score:0 },
    { text:"Neutral", category:"Commerce", score:0 },
  ]},
  { id:3, question:"Are you interested in applied research and product development?", options:[
    { text:"Yes", category:"Both", score:2 },
    { text:"Yes for tech products", category:"NonMedical", score:1 },
    { text:"Prefer creative R&D", category:"Arts", score:0 },
    { text:"Prefer business R&D", category:"Commerce", score:1 },
  ]},
  { id:4, question:"Do you enjoy working on practical lab and field problems?", options:[
    { text:"Yes", category:"Both", score:2 },
    { text:"Prefer building machines", category:"NonMedical", score:1 },
    { text:"Prefer creative projects", category:"Arts", score:0 },
    { text:"Prefer market research", category:"Commerce", score:0 },
  ]},
  { id:5, question:"Do you like data-driven life sciences topics?", options:[
    { text:"Yes", category:"Both", score:2 },
    { text:"I like data heavily", category:"NonMedical", score:1 },
    { text:"No", category:"Arts", score:0 },
    { text:"Neutral", category:"Commerce", score:0 },
  ]},
  { id:6, question:"Would you consider careers like biotech engineer or research associate?", options:[
    { text:"Yes", category:"Both", score:2 },
    { text:"Maybe engineering", category:"NonMedical", score:1 },
    { text:"No", category:"Arts", score:0 },
    { text:"No", category:"Commerce", score:0 },
  ]},
  { id:7, question:"Do you enjoy programming for scientific problems?", options:[
    { text:"Yes", category:"Both", score:2 },
    { text:"Yes for general CS", category:"NonMedical", score:1 },
    { text:"No", category:"Arts", score:0 },
    { text:"Neutral", category:"Commerce", score:0 },
  ]},
  { id:8, question:"Do you prefer interdisciplinary teamwork?", options:[
    { text:"Yes", category:"Both", score:2 },
    { text:"Sometimes", category:"NonMedical", score:1 },
    { text:"Sometimes", category:"Arts", score:0 },
    { text:"Yes", category:"Commerce", score:1 },
  ]},
  { id:9, question:"Do you enjoy lab analytics and machine learning for biology?", options:[
    { text:"Yes", category:"Both", score:2 },
    { text:"Prefer ML for engineering", category:"NonMedical", score:1 },
    { text:"No", category:"Arts", score:0 },
    { text:"Neutral", category:"Commerce", score:0 },
  ]},
  { id:10, question:"Would you take vocational training or applied courses?", options:[
    { text:"Yes", category:"Both", score:2 },
    { text:"Maybe engineering diplomas", category:"NonMedical", score:1 },
    { text:"No", category:"Arts", score:0 },
    { text:"No", category:"Commerce", score:0 },
  ]},
  { id:11, question:"Are you curious about biotech startups and innovation?", options:[
    { text:"Yes", category:"Both", score:2 },
    { text:"Yes, tech startups appeal", category:"NonMedical", score:1 },
    { text:"No", category:"Arts", score:0 },
    { text:"Maybe business side", category:"Commerce", score:1 },
  ]},
  { id:12, question:"Do you enjoy experiments that combine coding and biology?", options:[
    { text:"Yes", category:"Both", score:2 },
    { text:"Yes, coding", category:"NonMedical", score:1 },
    { text:"No", category:"Arts", score:0 },
    { text:"No", category:"Commerce", score:0 },
  ]},
  { id:13, question:"Do you like elective subjects like biotechnology or bioinformatics?", options:[
    { text:"Yes", category:"Both", score:2 },
    { text:"Sometimes", category:"NonMedical", score:1 },
    { text:"No", category:"Arts", score:0 },
    { text:"Neutral", category:"Commerce", score:0 },
  ]},
  { id:14, question:"Do you enjoy hands-on productization (lab-to-market)?", options:[
    { text:"Yes", category:"Both", score:2 },
    { text:"Yes, in engineering", category:"NonMedical", score:1 },
    { text:"No", category:"Arts", score:0 },
    { text:"Yes, business side", category:"Commerce", score:1 },
  ]},
  { id:15, question:"Are you excited by careers that bridge disciplines?", options:[
    { text:"Yes", category:"Both", score:2 },
    { text:"Sometimes", category:"NonMedical", score:1 },
    { text:"No", category:"Arts", score:0 },
    { text:"No", category:"Commerce", score:0 },
  ]},
];

const mockCareers = [
  { title:"Biotech Engineer", category:"Both", description:"Industry R&D, startups, applied research." },
  { title:"Bioinformatics Analyst", category:"Both", description:"Data & biology crossover roles." },
  { title:"Lab Technician", category:"Both", description:"Applied lab roles and diagnostics." },
];

export default function QuizBoth({ onComplete }) {
  return <QuizTemplate questions={questions} careers={mockCareers} onComplete={onComplete} />;
}
