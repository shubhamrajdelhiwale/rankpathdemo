// src/pages/TestRunner.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";

export default function TestRunner() {
  const { id: testId } = useParams();
  const navigate = useNavigate();
  const LS_KEY = `test-progress-${testId}`;
  const RESULT_KEY = `result-${testId}`;

  const [loading, setLoading] = useState(true);
  const [sections, setSections] = useState([]);
  const [testInfo, setTestInfo] = useState(null);

  const [activeSectionIndex, setActiveSectionIndex] = useState(0);
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);

  const [answers, setAnswers] = useState({});
  const [marked, setMarked] = useState(new Set());
  const [visited, setVisited] = useState(new Set());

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

  // LOAD TEST DATA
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
          questions: (qRows || []).filter((qq) => qq.section_id === sec.id).map(normalize),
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

  if (loading) return <div className="p-20 text-center">Loading…</div>;

  const sec = sections[activeSectionIndex];
  const q = sec?.questions?.[activeQuestionIndex];

  if (!q) return <div className="p-20">Question missing.</div>;

  // SELECT OPTION
  const handleSelectOption = (idx) => {
    setAnswers((prev) => {
      const cp = { ...prev };
      const key = sec.key || sec.id;
      cp[key] = { ...cp[key], [q.id]: idx };
      return cp;
    });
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

    if (isAct) return "bg-sky-500 text-white";
    if (!vis) return "bg-white border text-black";
    if (mark && ans !== undefined) return "bg-yellow-400 text-black";
    if (mark) return "bg-red-500 text-white";
    if (ans !== undefined) return "bg-green-500 text-white";
    return "bg-blue-400 text-white";
  };

  // SUBMIT TEST — FINAL VERSION
  const handleSubmit = async () => {
    try {
      // require logged-in user
      const { data: userData, error: userErr } = await supabase.auth.getUser();
      if (userErr) {
        console.error("auth.getUser error:", userErr);
      }
      const user = userData?.user;
      if (!user) {
        alert("Login required to submit test.");
        return;
      }

      // FINAL SCORE + SUMMARY
      let totalScore = 0;
      let totalQuestions = 0;

      const sectionSummary = sections.map((s) => {
        const secKey = s.key || s.id;
        const userSecAnswers = answers[secKey] || {};

        let correct = 0;
        let wrong = 0;
        let unanswered = 0;

        s.questions.forEach((qu) => {
          totalQuestions++;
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
        total_questions: totalQuestions,
        summary: sectionSummary,
        created_at: new Date().toISOString(),
      };

      // Insert to DB (capture error if any)
      const { data: insertData, error: insertErr } = await supabase
        .from("test_results")
        .insert(finalResult);

      if (insertErr) {
        console.error("Failed to insert result to DB:", insertErr);
        // still continue to store client-side result so user sees it
      } else {
        // if DB returns an inserted row with id, attach it to finalResult for client-side convenience
        if (Array.isArray(insertData) && insertData[0]) {
          finalResult.db_row = insertData[0];
        }
      }

      // Save result in localStorage so ResultPage can read after refresh/navigation
      try {
        localStorage.setItem(RESULT_KEY, JSON.stringify(finalResult));
      } catch (err) {
        console.error("Failed to save result to localStorage:", err);
      }

      // Clear progress
      try {
        localStorage.removeItem(LS_KEY);
      } catch (err) {
        console.error("Failed to remove progress key:", err);
      }

      // Navigate to result page (we also pass state for immediate render)
      navigate(`/UPSCTests/result/${testId}`, { state: finalResult });
    } catch (e) {
      console.error("submit error:", e);
      alert("Error submitting test");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-black">
      <div className="max-w-7xl mx-auto py-6 px-6">
        <h1 className="text-3xl font-bold text-center mb-6">
          {testInfo?.title}
        </h1>

        <div className="grid grid-cols-12 gap-6">
          {/* LEFT PALETTE */}
          <aside className="col-span-3 bg-white p-4 rounded-xl shadow h-[75vh] overflow-auto">
            {sections.map((s, si) => (
              <div key={s.id} className="mb-4">
                <div className="flex justify-between">
                  <h3 className="font-semibold">{s.title}</h3>
                  <span className="text-sm">
                    {Object.keys(answers[s.key || s.id] || {}).length}/
                    {s.questions.length}
                  </span>
                </div>

                <div className="grid grid-cols-5 gap-2 mt-2">
                  {s.questions.map((qq, qi) => (
                    <button
                      key={qq.id}
                      onClick={() => goTo(si, qi)}
                      className={`px-2 py-2 rounded text-sm border font-semibold ${getColor(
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
          </aside>

          {/* RIGHT PANEL */}
          <main className="col-span-9">
            <div className="bg-white shadow p-6 rounded-xl">
              <div className="flex justify-between mb-4">
                <div>
                  <h2 className="text-lg font-semibold">
                    Question: {activeQuestionIndex + 1}
                  </h2>
                  <p className="text-sm text-gray-500">{sec.title}</p>
                </div>
                <div className="font-bold text-red-600">59:56</div>
              </div>

              <div className="border rounded p-4">
                <p className="mb-4">{q.text}</p>

                <div className="grid gap-3">
                  {Array.isArray(q.options) && q.options.length > 0 ? (
                    q.options.map((opt, idx) => {
                      const sel = answers[sec.key || sec.id]?.[q.id];

                      return (
                        <label
                          key={idx}
                          className={`flex items-center gap-3 p-3 border rounded cursor-pointer ${sel === idx ? "bg-sky-100 border-sky-400" : "bg-white"
                            }`}
                        >
                          <input
                            type="radio"
                            checked={sel === idx}
                            onChange={() => handleSelectOption(idx)}
                          />
                          <span>{opt}</span>
                        </label>
                      );
                    })
                  ) : (
                    <div className="text-red-600">Options missing in DB.</div>
                  )}
                </div>
              </div>

              <div className="flex justify-between mt-4">
                <div className="flex gap-2">
                  <button onClick={handlePrev} className="px-4 py-2 bg-gray-200 rounded">
                    Previous
                  </button>

                  <button onClick={toggleMark} className="px-4 py-2 bg-yellow-200 rounded">
                    {marked.has(q.id) ? "UnMark It" : "Mark for Review"}
                  </button>

                  <button onClick={handleNext} className="px-4 py-2 bg-sky-500 text-white rounded">
                    Save & Next
                  </button>
                </div>


                <button onClick={handleSubmit} className="px-4 py-2 bg-green-500 text-white rounded">
                  Submit Test
                </button>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
