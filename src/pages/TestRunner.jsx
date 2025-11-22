// src/pages/TestRunner.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";
import Webcam from "react-webcam"; // NEW: camera preview

export default function TestRunner() {
  const { id: testId } = useParams();
  const navigate = useNavigate();
  const LS_KEY = `test-progress-${testId}`;
  const RESULT_KEY = `result-${testId}`;
  const TIMER_KEY = `test-timer-${testId}`; // unique localStorage key for timer start time

  const [loading, setLoading] = useState(true);
  const [sections, setSections] = useState([]);
  const [testInfo, setTestInfo] = useState(null);

  const [activeSectionIndex, setActiveSectionIndex] = useState(0);
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);

  const [answers, setAnswers] = useState({});
  const [marked, setMarked] = useState(new Set());
  const [visited, setVisited] = useState(new Set());

  const [remainingMs, setRemainingMs] = useState(null); // remaining time in ms
  const [isPaused, setIsPaused] = useState(false); // pause flag (if allowed)

  const [zoom, setZoom] = useState(1); // zoom factor for question panel
  const [userName, setUserName] = useState(""); // optional for top bar

  // === FULLSCREEN + REMOVE SITE LAYOUT ===
  useEffect(() => {
    document.body.classList.add("exam-mode");
    document.body.style.overflow = "hidden";

    const goFull = () => {
      const el = document.documentElement;
      if (el.requestFullscreen) el.requestFullscreen();
      else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
      else if (el.msRequestFullscreen) el.msRequestFullscreen();
    };
    goFull();

    const handleExit = () => {
      if (!document.fullscreenElement) goFull();
    };
    document.addEventListener("fullscreenchange", handleExit);

    return () => {
      document.body.classList.remove("exam-mode");
      document.body.style.overflow = "auto";
      document.removeEventListener("fullscreenchange", handleExit);
      document.exitFullscreen?.();
    };
  }, []);

  // LOAD CURRENT USER NAME (for top bar)
  useEffect(() => {
    (async () => {
      try {
        const { data } = await supabase.auth.getUser();
        const user = data?.user;
        if (user) {
          setUserName(user.user_metadata?.full_name || user.email || "Candidate");
        }
      } catch (e) {
        console.error("getUser error:", e);
      }
    })();
  }, []);

  // RESTORE PROGRESS
  useEffect(() => {
    const saved = localStorage.getItem(LS_KEY);
    if (saved) {
      try {
        const p = JSON.parse(saved);
        setAnswers(p.answers || {});
        setMarked(new Set(p.marked || []));
        setVisited(new Set(p.visited || []));
        setActiveSectionIndex(p.activeSectionIndex || 0);
        setActiveQuestionIndex(p.activeQuestionIndex || 0);
      } catch (err) {
        console.error("Failed to parse saved progress:", err);
      }
    }
  }, [LS_KEY]);

  // SAVE PROGRESS
  useEffect(() => {
    if (!loading) {
      try {
        localStorage.setItem(
          LS_KEY,
          JSON.stringify({
            answers,
            marked: [...marked],
            visited: [...visited],
            activeSectionIndex,
            activeQuestionIndex,
          })
        );
      } catch (err) {
        console.error("Failed to save progress:", err);
      }
    }
  }, [answers, marked, visited, activeSectionIndex, activeQuestionIndex, loading, LS_KEY]);

  // LOAD TEST DATA (testInfo + sections + questions)
  useEffect(() => {
    let mounted = true;

    async function load() {
      setLoading(true);

      try {
        const { data: t, error: tErr } = await supabase
          .from("tests")
          .select("*")
          .eq("id", testId)
          .maybeSingle();

        if (tErr) console.error("tests fetch error:", tErr);
        if (!mounted) return;
        setTestInfo(t || null);

        const { data: secRows = [], error: secErr } = await supabase
          .from("sections")
          .select("*")
          .eq("test_id", testId);
        if (secErr) console.error("sections fetch error:", secErr);

        const { data: qRows = [], error: qErr } = await supabase
          .from("questions")
          .select("*")
          .eq("test_id", testId);
        if (qErr) console.error("questions fetch error:", qErr);

        const normalize = (q) => ({
          id: q.id,
          text:
            q.text ||
            q.question ||
            q.title ||
            q.statement ||
            q.prompt ||
            "",
          options: q.options?.length
            ? q.options
            : [q.option_a, q.option_b, q.option_c, q.option_d].filter(Boolean),
          correctIndex:
            typeof q.correct_answer === "number"
              ? q.correct_answer
              : typeof q.correctIndex === "number"
              ? q.correctIndex
              : undefined,
        });

        const grouped = (secRows || []).map((sec) => ({
          ...sec,
          questions: (qRows || [])
            .filter((qq) => qq.section_id === sec.id)
            .map(normalize),
        }));

        if (!mounted) return;

        setSections(grouped);

        // ensure answers has keys for each section (don't overwrite restored answers)
        const temp = {};
        grouped.forEach((s) => (temp[s.key || s.id] = {}));
        setAnswers((prev) => ({ ...temp, ...prev }));
      } catch (err) {
        console.error("load error:", err);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    load();
    return () => (mounted = false);
  }, [testId]);

  // derive test duration (in minutes) from testInfo (Supabase)
  const testDurationMinutes =
    testInfo?.duration_minutes ??
    testInfo?.duration ??
    testInfo?.time_limit ??
    60; // fallback 60 mins

  // TIMER EFFECT – persists via localStorage, auto-submits at 0
  useEffect(() => {
    if (!testInfo) return; // wait until we have test meta

    const durationMs = testDurationMinutes * 60 * 1000;
    let storedStart = localStorage.getItem(TIMER_KEY);

    if (!storedStart) {
      storedStart = Date.now().toString();
      localStorage.setItem(TIMER_KEY, storedStart);
    }

    const endTime = Number(storedStart) + durationMs;

    // initial tick
    const initialDiff = endTime - Date.now();
    setRemainingMs(initialDiff > 0 ? initialDiff : 0);

    const timerId = setInterval(() => {
      if (testInfo?.allow_pause && isPaused) return;

      const now = Date.now();
      const diff = endTime - now;

      if (diff <= 0) {
        setRemainingMs(0);
        clearInterval(timerId);
        handleSubmit(); // auto submit on timeout
      } else {
        setRemainingMs(diff);
      }
    }, 1000);

    return () => clearInterval(timerId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [testInfo, testDurationMinutes, isPaused]);

  // timer display values (mm:ss)
  const totalDurationMs = testDurationMinutes * 60 * 1000;
  const displayMs = remainingMs !== null ? remainingMs : totalDurationMs;
  const minutes = Math.max(0, Math.floor(displayMs / 60000));
  const seconds = Math.max(0, Math.floor((displayMs % 60000) / 1000));

  if (loading) {
    return (
      <div className="exam-container flex items-center justify-center bg-white text-gray-800 text-lg">
        Loading…
      </div>
    );
  }

  const sec = sections[activeSectionIndex];
  const q = sec?.questions?.[activeQuestionIndex];

  if (!q) return <div className="exam-container p-20">Question missing.</div>;

  // SELECT OPTION
  const handleSelectOption = (idx) => {
    setAnswers((prev) => {
      const cp = { ...prev };
      const key = sec.key || sec.id;
      cp[key] = { ...cp[key], [q.id]: idx };
      return cp;
    });
    // mark as attempted
    setVisited((v) => new Set(v).add(q.id));
  };

  // NAVIGATION
  const handleNext = () => {
    setVisited((v) => new Set(v).add(q.id));

    if (activeQuestionIndex < sec.questions.length - 1) {
      setActiveQuestionIndex((x) => x + 1);
      return;
    }

    if (activeSectionIndex < sections.length - 1) {
      setActiveSectionIndex((x) => x + 1);
      setActiveQuestionIndex(0);
    }
  };

  const handlePrev = () => {
    if (activeQuestionIndex > 0) {
      setActiveQuestionIndex((x) => x - 1);
      return;
    }

    if (activeSectionIndex > 0) {
      const prevSec = sections[activeSectionIndex - 1];
      setActiveSectionIndex((x) => x - 1);
      setActiveQuestionIndex(prevSec.questions.length - 1);
    }
  };

  const toggleMark = () => {
    setMarked((m) => {
      const n = new Set(m);
      if (n.has(q.id)) n.delete(q.id);
      else n.add(q.id);
      return n;
    });
  };

  const goTo = (sIdx, qIdx) => {
    const target = sections[sIdx].questions[qIdx];
    setVisited((v) => new Set(v).add(target.id));
    setActiveSectionIndex(sIdx);
    setActiveQuestionIndex(qIdx);
  };

  const getColor = (s, qu, isAct) => {
    const ans = answers[s.key || s.id]?.[qu.id];
    const mark = marked.has(qu.id);
    const vis = visited.has(qu.id);

    if (isAct) return "bg-blue-600 text-white border-blue-700";
    if (!vis && !ans && !mark) return "bg-gray-200 text-black border-gray-300";
    if (mark && ans !== undefined) return "bg-purple-600 text-white border-purple-700";
    if (mark) return "bg-purple-300 text-black border-purple-400";
    if (ans !== undefined) return "bg-green-500 text-white border-green-600";
    return "bg-yellow-400 text-black border-yellow-500";
  };

  const totalAttempted = Object.values(answers).reduce((acc, secMap) => {
    if (!secMap) return acc;
    return acc + Object.keys(secMap).length;
  }, 0);

  const totalQuestions = sections.reduce(
    (acc, s) => acc + (s.questions?.length || 0),
    0
  );

  // SUBMIT TEST — FINAL VERSION (also used by timer auto-submit)
  const handleSubmit = async () => {
    try {
      const { data: userData, error: userErr } = await supabase.auth.getUser();
      if (userErr) {
        console.error("auth.getUser error:", userErr);
      }
      const user = userData?.user;
      if (!user) {
        alert("Login required to submit test.");
        return;
      }

      let totalScore = 0;
      let totalQuestionsLocal = 0;

      const sectionSummary = sections.map((s) => {
        const secKey = s.key || s.id;
        const userSecAnswers = answers[secKey] || {};

        let correct = 0;
        let wrong = 0;
        let unanswered = 0;

        s.questions.forEach((qu) => {
          totalQuestionsLocal++;
          const ans = userSecAnswers[qu.id];

          if (ans === undefined) {
            unanswered++;
          } else if (ans === qu.correctIndex) {
            correct++;
            totalScore++;
          } else {
            wrong++;
          }
        });

        return {
          section_id: s.id,
          section_title: s.title,
          total: s.questions.length,
          correct,
          wrong,
          unanswered,
        };
      });

      const finalResult = {
        user_id: user.id,
        test_id: testId,
        answers,
        marked: [...marked],
        visited: [...visited],
        score: totalScore,
        total_questions: totalQuestionsLocal,
        summary: sectionSummary,
        created_at: new Date().toISOString(),
      };

      const { data: insertData, error: insertErr } = await supabase
        .from("test_results")
        .insert(finalResult);

      if (insertErr) {
        console.error("Failed to insert result to DB:", insertErr);
      } else if (Array.isArray(insertData) && insertData[0]) {
        finalResult.db_row = insertData[0];
      }

      localStorage.setItem(RESULT_KEY, JSON.stringify(finalResult));
      localStorage.removeItem(LS_KEY);
      localStorage.removeItem(TIMER_KEY);

      navigate(`/UPSCTests/result/${testId}`, { state: finalResult });
    } catch (e) {
      console.error("submit error:", e);
      alert("Error submitting test");
    }
  };

  const handleZoomIn = () => setZoom((z) => Math.min(z + 0.1, 1.4));
  const handleZoomOut = () => setZoom((z) => Math.max(z - 0.1, 0.8));

  // -------------------------------------
  // CBT STYLE UI
  // -------------------------------------
  return (
    <div className="exam-container bg-[#f5f7ff] text-gray-900">
      {/* TOP BAR */}
      <div className="flex items-center justify-between px-6 py-2 bg-white shadow">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold">
            RP
          </div>
          <div>
            <div className="text-sm font-semibold uppercase text-gray-700">
              {testInfo?.exam_name || "UPSC / RRB MOCK TEST"}
            </div>
            <div className="text-xs text-gray-500">
              {testInfo?.title || "Test"} &nbsp;|&nbsp; Roll No:{" "}
              <span className="font-semibold text-gray-700">
                {testInfo?.roll_prefix || "8766306***"}
              </span>{" "}
              [{userName || "Candidate"}]
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Zoom buttons */}
          <div className="flex items-center gap-1">
            <button
              onClick={handleZoomIn}
              className="px-3 py-1 text-xs font-semibold border border-blue-500 text-blue-600 rounded hover:bg-blue-50"
            >
              Zoom (+)
            </button>
            <button
              onClick={handleZoomOut}
              className="px-3 py-1 text-xs font-semibold border border-blue-500 text-blue-600 rounded hover:bg-blue-50"
            >
              Zoom (-)
            </button>
          </div>

          {/* Timer + optional pause */}
          <div className="flex items-center gap-2">
            {testInfo?.allow_pause && (
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                className="px-3 py-1 rounded bg-yellow-100 text-yellow-800 text-xs font-semibold"
              >
                {isPaused ? "Resume" : "Pause"}
              </button>
            )}
            <span className="text-xs text-gray-500">Time Left</span>
            <div className="px-3 py-1 rounded bg-[#fff7e6] border border-[#ffb347] text-xs font-bold text-[#c05621]">
              {String(minutes).padStart(2, "0")}:
              {String(seconds).padStart(2, "0")}
            </div>
          </div>

          {/* Dummy profile icons */}
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-gray-300" />
            <div className="h-8 w-8 rounded-full bg-gray-300" />
          </div>
        </div>
      </div>

      {/* SECOND BAR (PART / STATS) */}
      <div className="flex items-center gap-4 px-6 py-2 bg-white border-b border-gray-200 text-xs">
        <button className="px-4 py-1 rounded bg-green-600 text-white font-semibold text-xs">
          PART-A
        </button>
        <button className="px-3 py-1 rounded text-blue-700 font-semibold hover:underline">
          SYMBOLS
        </button>
        <button className="px-3 py-1 rounded text-blue-700 font-semibold hover:underline">
          INSTRUCTIONS
        </button>

        <div className="ml-auto flex items-center gap-3">
          <span>
            Total Questions answered:{" "}
            <span className="font-bold text-blue-700">
              {totalAttempted}
            </span>
          </span>
          <span className="font-semibold text-red-600">
            Last {Math.floor(displayMs / 60000)} Minutes
          </span>
        </div>
      </div>

      {/* MAIN BODY */}
      <div className="flex flex-1 overflow-hidden">
        {/* LEFT PALETTE + ANALYSIS + CAMERA */}
        <div className="w-[260px] bg-white border-r border-gray-200 flex flex-col">
          {/* Sections and question palette */}
          <div className="flex-1 overflow-y-auto px-4 py-3">
            {sections.map((s, si) => (
              <div key={s.id} className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <button
                    onClick={() => {
                      setActiveSectionIndex(si);
                      setActiveQuestionIndex(0);
                    }}
                    className={`text-xs font-semibold px-2 py-1 rounded ${
                      si === activeSectionIndex
                        ? "bg-blue-600 text-white"
                        : "bg-gray-200 text-gray-800"
                    }`}
                  >
                    {s.title}
                  </button>
                  <span className="text-[11px] text-gray-600">
                    {Object.keys(answers[s.key || s.id] || {}).length}/
                    {s.questions.length}
                  </span>
                </div>

                <div className="grid grid-cols-5 gap-2">
                  {s.questions.map((qq, qi) => (
                    <button
                      key={qq.id}
                      onClick={() => goTo(si, qi)}
                      className={`w-8 h-8 rounded text-[11px] font-semibold flex items-center justify-center border ${getColor(
                        s,
                        qq,
                        si === activeSectionIndex && qi === activeQuestionIndex
                      )}`}
                    >
                      {qi + 1}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            {/* Small analysis */}
            <div className="mt-4 border-t pt-3 text-[11px]">
              <div className="font-semibold mb-2">Summary</div>
              <div className="flex items-center justify-between mb-1">
                <span>Answered</span>
                <span className="font-bold text-green-600">
                  {totalAttempted}
                </span>
              </div>
              <div className="flex items-center justify-between mb-1">
                <span>Not Answered</span>
                <span className="font-bold text-red-500">
                  {totalQuestions - totalAttempted}
                </span>
              </div>
            </div>
          </div>

          {/* Camera Box */}
          <div className="border-t px-4 py-3 bg-gray-50">
            <button className="mb-2 text-xs px-3 py-1 bg-blue-600 text-white rounded">
              Hide Camera
            </button>
            <div className="w-full h-32 rounded border overflow-hidden bg-black">
              <Webcam
                audio={false}
                className="w-full h-full object-cover"
                videoConstraints={{ facingMode: "user" }}
              />
            </div>
          </div>
        </div>

        {/* RIGHT SIDE – QUESTION PANEL */}
        <div className="flex-1 p-4 overflow-auto">
          <div
            className="bg-white border border-gray-200 shadow-sm rounded pb-6"
            style={{
              transform: `scale(${zoom})`,
              transformOrigin: "top center",
            }}
          >
            {/* Question header & controls */}
            <div className="flex items-center justify-between px-6 py-3 border-b">
              <div>
                <div className="text-sm font-semibold">
                  Question : {activeQuestionIndex + 1}
                </div>
                <div className="text-xs text-gray-500">
                  {sec.title}
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs">
                <button
                  onClick={toggleMark}
                  className="px-3 py-1 bg-purple-600 text-white font-semibold rounded"
                >
                  {marked.has(q.id) ? "Unmark" : "Mark for Review"}
                </button>
                <button
                  onClick={handleNext}
                  className="px-3 py-1 bg-blue-600 text-white font-semibold rounded"
                >
                  Save & Next
                </button>
                <button
                  onClick={handleSubmit}
                  className="px-3 py-1 bg-green-600 text-white font-semibold rounded"
                >
                  Submit Test
                </button>
              </div>
            </div>

            {/* Question body */}
            <div className="px-6 pt-4">
              <div className="mb-4 text-sm leading-relaxed">{q.text}</div>

              <div className="space-y-2">
                {Array.isArray(q.options) && q.options.length > 0 ? (
                  q.options.map((opt, idx) => {
                    const sel = answers[sec.key || sec.id]?.[q.id];
                    return (
                      <label
                        key={idx}
                        className={`flex items-center gap-3 px-4 py-2 border rounded cursor-pointer text-sm ${
                          sel === idx
                            ? "bg-blue-50 border-blue-500"
                            : "bg-white border-gray-300 hover:bg-gray-50"
                        }`}
                      >
                        <input
                          type="radio"
                          className="h-4 w-4"
                          checked={sel === idx}
                          onChange={() => handleSelectOption(idx)}
                        />
                        <span>{opt}</span>
                      </label>
                    );
                  })
                ) : (
                  <div className="text-red-600 text-sm">
                    Options missing in DB.
                  </div>
                )}
              </div>

              {/* Bottom navigation */}
              <div className="mt-6 flex justify-between items-center border-t pt-4">
                <button
                  onClick={handlePrev}
                  disabled={activeQuestionIndex === 0 && activeSectionIndex === 0}
                  className="px-4 py-2 bg-gray-300 text-sm rounded disabled:opacity-60"
                >
                  ◀ Prev
                </button>

                <div className="flex gap-3 text-xs">
                  <button
                    onClick={toggleMark}
                    className="px-4 py-2 bg-purple-600 text-white rounded"
                  >
                    {marked.has(q.id) ? "Unmark" : "Mark for Review"}
                  </button>
                  <button
                    onClick={handleNext}
                    className="px-4 py-2 bg-blue-600 text-white rounded"
                  >
                    Save & Next ▶
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> 
    </div>
  );
}
