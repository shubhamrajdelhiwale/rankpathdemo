// src/pages/questions.js

const questions = {
  reasoning: Array.from({ length: 25 }, (_, i) => ({
    id: i + 1,
    question: `Reasoning Question ${i + 1}: What comes next in the series?`,
    options: ["A", "B", "C", "D"],
    answer: "A",
  })),
  maths: Array.from({ length: 25 }, (_, i) => ({
    id: i + 1,
    question: `Maths Question ${i + 1}: Solve for x in 2x + 5 = 9`,
    options: ["x=2", "x=3", "x=1", "x=4"],
    answer: "x=2",
  })),
  gk: Array.from({ length: 25 }, (_, i) => ({
    id: i + 1,
    question: `GK Question ${i + 1}: Who was the first President of India?`,
    options: ["Nehru", "Gandhi", "Rajendra Prasad", "Ambedkar"],
    answer: "Rajendra Prasad",
  })),
  english: Array.from({ length: 25 }, (_, i) => ({
    id: i + 1,
    question: `English Question ${i + 1}: Choose the correct synonym.`,
    options: ["Fast", "Slow", "Lazy", "Late"],
    answer: "Fast",
  })),
};

export default questions;
