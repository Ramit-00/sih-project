// src/QuizCommerce.jsx
import React from "react";
import QuizTemplate from "./QuizTemplate";

const questions = [
  { id:1, question:"Are you interested in money, markets and economics?", options:[
    { text:"Yes", category:"Commerce", score:2 },
    { text:"Somewhat", category:"Both", score:1 },
    { text:"No", category:"Arts", score:0 },
    { text:"No", category:"NonMedical", score:0 },
  ]},
  { id:2, question:"Do you enjoy accounting or keeping financial records?", options:[
    { text:"Yes", category:"Commerce", score:2 },
    { text:"Sometimes", category:"Both", score:1 },
    { text:"No", category:"Arts", score:0 },
    { text:"Neutral", category:"NonMedical", score:0 },
  ]},
  { id:3, question:"Would you enjoy roles in finance, banking or CA?", options:[
    { text:"Yes", category:"Commerce", score:2 },
    { text:"Maybe business analytics", category:"Both", score:1 },
    { text:"No", category:"Arts", score:0 },
    { text:"No", category:"NonMedical", score:0 },
  ]},
  { id:4, question:"Do you like case studies and business strategy?", options:[
    { text:"Yes", category:"Commerce", score:2 },
    { text:"Sometimes", category:"Both", score:1 },
    { text:"No", category:"Arts", score:0 },
    { text:"No", category:"NonMedical", score:0 },
  ]},
  { id:5, question:"Are you comfortable with numbers and spreadsheets?", options:[
    { text:"Yes", category:"Commerce", score:2 },
    { text:"Somewhat", category:"Both", score:1 },
    { text:"No", category:"Arts", score:0 },
    { text:"Prefer formulas", category:"NonMedical", score:0 },
  ]},
  { id:6, question:"Would you like to work in business or startups?", options:[
    { text:"Yes", category:"Commerce", score:2 },
    { text:"Yes, in product/data", category:"Both", score:1 },
    { text:"No", category:"Arts", score:0 },
    { text:"Maybe in tech", category:"NonMedical", score:0 },
  ]},
  { id:7, question:"Do you enjoy market research and consumer trends?", options:[
    { text:"Yes", category:"Commerce", score:2 },
    { text:"Sometimes", category:"Both", score:1 },
    { text:"No", category:"Arts", score:0 },
    { text:"No", category:"NonMedical", score:0 },
  ]},
  { id:8, question:"Do you prefer logical analysis over creative expression?", options:[
    { text:"Yes", category:"Commerce", score:2 },
    { text:"Somewhat", category:"Both", score:1 },
    { text:"No", category:"Arts", score:0 },
    { text:"No", category:"NonMedical", score:0 },
  ]},
  { id:9, question:"Would you consider careers like CA, Investment Banker or Financial Analyst?", options:[
    { text:"Yes", category:"Commerce", score:2 },
    { text:"Maybe business analyst", category:"Both", score:1 },
    { text:"No", category:"Arts", score:0 },
    { text:"No", category:"NonMedical", score:0 },
  ]},
  { id:10, question:"Are you good at persuasion and negotiations?", options:[
    { text:"Yes", category:"Commerce", score:2 },
    { text:"Somewhat", category:"Both", score:1 },
    { text:"No", category:"Arts", score:0 },
    { text:"No", category:"NonMedical", score:0 },
  ]},
  { id:11, question:"Do you enjoy analysing business cases or company reports?", options:[
    { text:"Yes", category:"Commerce", score:2 },
    { text:"Sometimes", category:"Both", score:1 },
    { text:"No", category:"Arts", score:0 },
    { text:"No", category:"NonMedical", score:0 },
  ]},
  { id:12, question:"Do you like planning budgets and financial models?", options:[
    { text:"Yes", category:"Commerce", score:2 },
    { text:"Sometimes", category:"Both", score:1 },
    { text:"No", category:"Arts", score:0 },
    { text:"No", category:"NonMedical", score:0 },
  ]},
  { id:13, question:"Do you enjoy working with clients and stakeholders?", options:[
    { text:"Yes", category:"Commerce", score:2 },
    { text:"Yes, cross-functional", category:"Both", score:1 },
    { text:"No", category:"Arts", score:0 },
    { text:"No", category:"NonMedical", score:0 },
  ]},
  { id:14, question:"Do you enjoy competitive exams like CA/CS?", options:[
    { text:"Yes", category:"Commerce", score:2 },
    { text:"Maybe other exams", category:"Both", score:1 },
    { text:"No", category:"Arts", score:0 },
    { text:"No", category:"NonMedical", score:0 },
  ]},
  { id:15, question:"Do you prefer structured corporate paths over freelance creative work?", options:[
    { text:"Yes", category:"Commerce", score:2 },
    { text:"Depends", category:"Both", score:1 },
    { text:"No", category:"Arts", score:0 },
    { text:"No", category:"NonMedical", score:0 },
  ]},
];

const mockCareers = [
  { title:"Financial Analyst", category:"Commerce", description:"Finance, investment, corporate roles." },
  { title:"Chartered Accountant (CA)", category:"Commerce", description:"Accounting, taxation and audits." },
  { title:"Business Analyst", category:"Both", description:"Product, data & business roles." },
];

export default function QuizCommerce({ onComplete }) {
  return <QuizTemplate questions={questions} careers={mockCareers} onComplete={onComplete} />;
}
