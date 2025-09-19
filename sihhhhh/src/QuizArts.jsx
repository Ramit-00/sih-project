// src/QuizArts.jsx
import React from "react";
import QuizTemplate from "./QuizTemplate";

const questions = [
  { id:1, question:"Do you enjoy storytelling, reading or writing?", options:[
    { text:"Yes, very much", category:"Arts", score:2 },
    { text:"Sometimes", category:"Commerce", score:1 },
    { text:"Prefer sciences", category:"NonMedical", score:0 },
    { text:"Neutral", category:"Both", score:0 },
  ]},
  { id:2, question:"Do you enjoy painting, sketching or design?", options:[
    { text:"Yes", category:"Arts", score:2 },
    { text:"I like UI design", category:"Both", score:1 },
    { text:"No", category:"NonMedical", score:0 },
    { text:"No", category:"Commerce", score:0 },
  ]},
  { id:3, question:"Are you drawn to history, culture and society topics?", options:[
    { text:"Yes", category:"Arts", score:2 },
    { text:"Somewhat", category:"Commerce", score:1 },
    { text:"Not really", category:"NonMedical", score:0 },
    { text:"Neutral", category:"Both", score:0 },
  ]},
  { id:4, question:"Do you enjoy performing arts or music?", options:[
    { text:"Yes", category:"Arts", score:2 },
    { text:"Hobby level", category:"Both", score:1 },
    { text:"No", category:"NonMedical", score:0 },
    { text:"No", category:"Commerce", score:0 },
  ]},
  { id:5, question:"Do you like analysing society and human behaviour?", options:[
    { text:"Yes", category:"Arts", score:2 },
    { text:"Somewhat (psych/econ)", category:"Commerce", score:1 },
    { text:"Not particularly", category:"NonMedical", score:0 },
    { text:"Neutral", category:"Both", score:0 },
  ]},
  { id:6, question:"Would you enjoy careers like writer, designer or curator?", options:[
    { text:"Yes", category:"Arts", score:2 },
    { text:"Maybe marketing", category:"Commerce", score:1 },
    { text:"No", category:"NonMedical", score:0 },
    { text:"No", category:"Both", score:0 },
  ]},
  { id:7, question:"Do you enjoy project-based creative work?", options:[
    { text:"Yes", category:"Arts", score:2 },
    { text:"Sometimes", category:"Both", score:1 },
    { text:"Prefer technical problems", category:"NonMedical", score:0 },
    { text:"Prefer business projects", category:"Commerce", score:0 },
  ]},
  { id:8, question:"Do you like visual communication (graphics, UX)?", options:[
    { text:"Yes", category:"Arts", score:2 },
    { text:"Yes, UX overlaps", category:"Both", score:1 },
    { text:"No", category:"NonMedical", score:0 },
    { text:"Neutral", category:"Commerce", score:0 },
  ]},
  { id:9, question:"Do you enjoy debating, philosophy, or critical thinking?", options:[
    { text:"Yes", category:"Arts", score:2 },
    { text:"Sometimes (economics)", category:"Commerce", score:1 },
    { text:"Not much", category:"NonMedical", score:0 },
    { text:"Neutral", category:"Both", score:0 },
  ]},
  { id:10, question:"Would you pursue a creative portfolio rather than exams?", options:[
    { text:"Yes", category:"Arts", score:2 },
    { text:"Maybe alongside studies", category:"Both", score:1 },
    { text:"No", category:"NonMedical", score:0 },
    { text:"No", category:"Commerce", score:0 },
  ]},
  { id:11, question:"Do you enjoy organising cultural or community events?", options:[
    { text:"Yes", category:"Arts", score:2 },
    { text:"Yes, community outreach", category:"Both", score:1 },
    { text:"No", category:"NonMedical", score:0 },
    { text:"No", category:"Commerce", score:0 },
  ]},
  { id:12, question:"Do you prefer subjective analysis over quantitative analysis?", options:[
    { text:"Yes", category:"Arts", score:2 },
    { text:"Sometimes", category:"Commerce", score:1 },
    { text:"No", category:"NonMedical", score:0 },
    { text:"Neutral", category:"Both", score:0 },
  ]},
  { id:13, question:"Are you inspired by literature, music or theatre?", options:[
    { text:"Yes", category:"Arts", score:2 },
    { text:"Somewhat", category:"Both", score:1 },
    { text:"Not really", category:"NonMedical", score:0 },
    { text:"Neutral", category:"Commerce", score:0 },
  ]},
  { id:14, question:"Would you prefer a flexible creative career over rigid corporate hours?", options:[
    { text:"Yes", category:"Arts", score:2 },
    { text:"Depends", category:"Both", score:1 },
    { text:"No, prefer structure", category:"NonMedical", score:0 },
    { text:"Prefer structure/business", category:"Commerce", score:0 },
  ]},
  { id:15, question:"Do you enjoy collaborating on creative teams?", options:[
    { text:"Yes", category:"Arts", score:2 },
    { text:"Yes (design + tech teams)", category:"Both", score:1 },
    { text:"Sometimes", category:"NonMedical", score:0 },
    { text:"Yes (product/business)", category:"Commerce", score:1 },
  ]},
];

const mockCareers = [
  { title:"Graphic Designer", category:"Arts", description:"UI, branding, illustration." },
  { title:"Writer / Journalist", category:"Arts", description:"Content, reporting, creative writing." },
  { title:"Curator / Researcher", category:"Arts", description:"Museums, culture, social research." },
];

export default function QuizArts({ onComplete }) {
  return <QuizTemplate questions={questions} careers={mockCareers} onComplete={onComplete} />;
}
