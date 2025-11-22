import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { useParams } from "react-router-dom";

export default function TestScreen() {
  const { testId } = useParams();

  const [test, setTest] = useState(null);
  const [sections, setSections] = useState([]);
  const [questions, setQuestions] = useState([]);

  const [activeSection, setActiveSection] = useState(null);
  const [currentQ, setCurrentQ] = useState(1);

  const [answers, setAnswers] = useState({});
  const [status, setStatus] = useState({});

  // -------------------------------------
  // LOAD TEST, SECTIONS, QUESTIONS
  // -------------------------------------
  useEffect(() => {
    loadTestData();
  }, []);

  const loadTestData = async () => {
    // Test
    const { data: testData } = await supabase
      .from("tests")
      .select("*")
      .eq("id", testId)
      .single();
    setTest(testData);

    // Sections
    const { data: sectionData } = await supabase
      .from("sections")
      .select("*")
      .eq("test_id", testId)
      .order("id");

    setSections(sectionData);
    if (sectionData.length > 0) setActiveSection(sectionData[0].id);

    // Questions
    const { data: qData } = await supabase
      .from("questions")
      .select("*")
      .eq("test_id", testId)
      .order("id");

    setQuestions(qData);
  };


  // === FULLSCREEN + REMOVE SITE LAYOUT ===
useEffect(() => {
  // lock scroll & hide layout
  document.body.classList.add("exam-mode");
  document.body.style.overflow = "hidden";

  // enter fullscreen
  const goFull = () => {
    const el = document.documentElement;
    if (el.requestFullscreen) el.requestFullscreen();
    else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
    else if (el.msRequestFullscreen) el.msRequestFullscreen();
  };
  goFull();

  // auto re-enter if user exits
  const handleExit = () => {
    if (!document.fullscreenElement) goFull();
  };
  document.addEventListener("fullscreenchange", handleExit);

  return () => {
    // restore UI
    document.body.classList.remove("exam-mode");
    document.body.style.overflow = "auto";
    document.removeEventListener("fullscreenchange", handleExit);
    document.exitFullscreen?.();
  };
}, []);


  // -------------------------------------
  // LOADING SCREEN
  // -------------------------------------
  if (!test || sections.length === 0 || questions.length === 0) {
    return (
      <div className="h-screen flex items-center justify-center text-white text-xl">
        Loading Test...
      </div>
    );
  }

  // -------------------------------------
  // FILTER QUESTIONS BY SELECTED SECTION
  // -------------------------------------
  const sectionQuestions = questions.filter(
    (q) => q.section_id === activeSection
  );

  const numberedQuestions = sectionQuestions.map((q, index) => ({
    ...q,
    number: index + 1,
  }));

  const q = numberedQuestions[currentQ - 1];

  // -------------------------------------
  // ANSWER SELECTION
  // -------------------------------------
  const handleAnswer = (optIndex) => {
    setAnswers({ ...answers, [currentQ]: optIndex });
    setStatus({ ...status, [currentQ]: "attempted" });
  };

  const markForReview = () => {
    setStatus({ ...status, [currentQ]: "review" });
  };

  const nextQuestion = () => {
    if (!answers[currentQ] && status[currentQ] !== "review") {
      setStatus({ ...status, [currentQ]: "skipped" });
    }
    if (currentQ < numberedQuestions.length) setCurrentQ(currentQ + 1);
  };

  const prevQuestion = () => {
    if (currentQ > 1) setCurrentQ(currentQ - 1);
  };

  const getButtonColor = (id) => {
    switch (status[id]) {
      case "attempted":
        return "bg-green-500 text-white";
      case "review":
        return "bg-purple-500 text-white";
      case "skipped":
        return "bg-yellow-500 text-white";
      default:
        return "bg-gray-300 text-black";
    }
  };

  // -------------------------------------
  // UI
  // -------------------------------------
  return (
    <div className="exam-container">
    <div className="flex flex-col h-screen bg-gray-900 text-white">

      {/* HEADER */}
      <div className="flex justify-between items-center bg-gray-800 px-6 py-3 shadow-md">
        <h1 className="text-lg font-semibold">{test.title}</h1>
        <div className="text-red-400 font-bold">Time Left: 59:12</div>
      </div>

      {/* MAIN BODY */}
      <div className="flex flex-1 overflow-hidden">

        {/* LEFT SIDEBAR */}
        <div className="w-1/4 bg-gray-800 p-4 overflow-y-auto border-r border-gray-700">
          <h2 className="text-xl font-bold mb-4">Sections</h2>

          {/* Section Buttons */}
          <div className="flex flex-wrap gap-2 mb-4">
            {sections.map((sec) => (
              <button
                key={sec.id}
                onClick={() => {
                  setActiveSection(sec.id);
                  setCurrentQ(1);
                }}
                className={`px-3 py-1 rounded ${
                  activeSection === sec.id ? "bg-blue-500" : "bg-gray-600"
                }`}
              >
                {sec.title}
              </button>
            ))}
          </div>

          {/* Question numbers */}
          <h2 className="text-lg font-semibold mb-2">Questions</h2>

          <div className="grid grid-cols-5 gap-2">
            {numberedQuestions.map((x) => (
              <button
                key={x.id}
                onClick={() => setCurrentQ(x.number)}
                className={`w-10 h-10 rounded text-sm font-medium ${getButtonColor(
                  x.number
                )}`}
              >
                {x.number}
              </button>
            ))}
          </div>

          {/* Legend */}
          <div className="mt-6 text-sm space-y-1">
            <p><span className="inline-block w-4 h-4 bg-green-500 mr-2" />Attempted</p>
            <p><span className="inline-block w-4 h-4 bg-yellow-500 mr-2" />Skipped</p>
            <p><span className="inline-block w-4 h-4 bg-purple-500 mr-2" />Review</p>
            <p><span className="inline-block w-4 h-4 bg-gray-300 mr-2" />Not Visited</p>
          </div>
        </div>

        {/* RIGHT SIDE – QUESTION PANEL */}
        <div className="flex-1 p-8 flex flex-col">

          {/* Question */}
          <div className="mb-6">
            <h2 className="text-2xl font-semibold mb-4">
              Question {currentQ}: {q.text}
            </h2>

            <div className="space-y-3">
              {q.options.map((op, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswer(idx)}
                  className={`block w-full text-left border rounded px-4 py-2 ${
                    answers[currentQ] === idx
                      ? "bg-blue-500 border-blue-400"
                      : "bg-gray-700 border-gray-600 hover:bg-gray-600"
                  }`}
                >
                  {op}
                </button>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="mt-auto flex justify-between items-center border-t border-gray-700 pt-6">
            <button
              onClick={prevQuestion}
              disabled={currentQ === 1}
              className="bg-gray-600 px-4 py-2 rounded disabled:opacity-50"
            >
              Prev
            </button>

            <div className="flex gap-3">
              <button
                onClick={markForReview}
                className="bg-purple-600 px-4 py-2 rounded"
              >
                Mark for Review
              </button>
              <button
                onClick={nextQuestion}
                className="bg-blue-600 px-4 py-2 rounded"
              >
                Save & Next
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
    </div>
  );
}
