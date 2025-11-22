// src/pages/ResultPage.jsx
import React, { useEffect, useMemo, useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";

import {
  RadialBarChart,
  RadialBar,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const COLORS = {
  correct: "#16a34a", // green
  wrong: "#ef4444", // red
  unattempted: "#6b7280", // gray
  review: "#f59e0b", // amber
  bg: "#f8fafc",
};

export default function ResultPage() {
  const { id: testId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [testInfo, setTestInfo] = useState(null);
  const [result, setResult] = useState(null); // finalResult object
  const [user, setUser] = useState(null);
  const [rankInfo, setRankInfo] = useState(null); // { rank, totalParticipants, percentile }
  const [questionsMap, setQuestionsMap] = useState({}); // qid -> question (to show text/options)
  const [activeFilter, setActiveFilter] = useState("all"); // all/correct/wrong/unattempted/marked

  useEffect(() => {
  // Replace history so back doesn't go to TestPage
  window.history.pushState(null, "", window.location.href);

  const handleBack = () => {
    navigate("/UPSCTests");  // redirect where you want
  };

  window.addEventListener("popstate", handleBack);

  return () => {
    window.removeEventListener("popstate", handleBack);
  };
}, []);



  useEffect(() => {
    async function init() {
      setLoading(true);
      try {
        // 1) prefer location.state (navigate with state), else fetch from DB for current user
        const navResult = location.state;
        // Get current logged user
        const { data: authData } = await supabase.auth.getUser();
        const currentUser = authData?.data?.user || null;
        setUser(currentUser);

        // If navResult exists and looks like final result object, use it
        if (navResult && navResult.test_id && navResult.user_id) {
          setResult(navResult);
          // fetch test meta and questions too
          await fetchTestAndQuestions(navResult.test_id);
          // compute rank
          await fetchRank(navResult.test_id, navResult.user_id, navResult.score);
          setLoading(false);
          return;
        }

        if (!currentUser) {
          // try to load from localStorage result fallback
          const local = localStorage.getItem(`result-${testId}`);
          if (local) {
            const parsed = JSON.parse(local);
            setResult(parsed);
            await fetchTestAndQuestions(parsed.test_id || testId);
            await fetchRank(parsed.test_id || testId, parsed.user_id || null, parsed.score || 0);
            setLoading(false);
            return;
          }
          // no user and no local result -> prompt login / show message
          setLoading(false);
          return;
        }

        // fetch user's latest result for this test
        const { data: resRows, error: resErr } = await supabase
          .from("test_results")
          .select("*")
          .eq("test_id", testId)
          .eq("user_id", currentUser.id)
          .order("created_at", { ascending: false })
          .limit(1);

        if (resErr) throw resErr;

        const userResult = Array.isArray(resRows) && resRows.length > 0 ? resRows[0] : null;

        if (!userResult) {
          // maybe there is a result in sessionStorage (older flow)
          const local = localStorage.getItem(`result-${testId}`);
          if (local) {
            const parsed = JSON.parse(local);
            setResult(parsed);
            await fetchTestAndQuestions(parsed.test_id || testId);
            await fetchRank(parsed.test_id || testId, parsed.user_id || currentUser.id, parsed.score || 0);
            setLoading(false);
            return;
          }
          setLoading(false);
          return;
        }

        // adapt DB shape: ensure some fields are parsed if jsonb returned as object
        const finalRes = {
          ...userResult,
          answers: userResult.answers || {},
          marked: userResult.marked || [],
          visited: userResult.visited || [],
          summary: userResult.section_scores || userResult.summary || [],
          score: userResult.score ?? 0,
        };

        setResult(finalRes);

        await fetchTestAndQuestions(testId);
        await fetchRank(testId, currentUser.id, finalRes.score);

      } catch (e) {
        console.error("ResultPage init error:", e);
      } finally {
        setLoading(false);
      }
    }

    init();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [testId, location.state]);

  // fetch test metadata & questions (map)
  async function fetchTestAndQuestions(tid) {
    try {
      const { data: testRows } = await supabase
        .from("tests")
        .select("*")
        .eq("id", tid)
        .maybeSingle();
      setTestInfo(testRows || null);

      // fetch sections and questions (to show question text/options)
      const { data: sections } = await supabase
        .from("sections")
        .select("*")
        .eq("test_id", tid);

      const { data: questions } = await supabase
        .from("questions")
        .select("*")
        .eq("test_id", tid);

      // build map of questions by id
      const qmap = {};
      (questions || []).forEach((q) => {
        // normalize options
        let opts = q.options;
        if (!Array.isArray(opts)) {
          const arr = [q.option_a, q.option_b, q.option_c, q.option_d].filter(Boolean);
          opts = arr;
        }
        qmap[q.id] = {
          id: q.id,
          text: q.text || q.question || q.title || "",
          options: opts || [],
          correctIndex:
            typeof q.correct_answer === "number"
              ? q.correct_answer
              : typeof q.correct === "number"
                ? q.correct
                : q.correctIndex ?? undefined,
          explanation: q.explanation ?? q.explain ?? q.solution ?? null,
          raw: q,
          section_id: q.section_id,
        };
      });

      setQuestionsMap(qmap);

      // If result lacks summary but we have questions+answers -> compute section summary
      if (result && (!result.summary || result.summary.length === 0)) {
        const computed = computeSectionSummaryFromResult(result, sections || [], qmap);
        setResult((r) => ({ ...r, summary: computed }));
      }
    } catch (e) {
      console.error("fetchTestAndQuestions error", e);
    }
  }

  // compute section summary if not present
  function computeSectionSummaryFromResult(res, sections = [], qmap = {}) {
    // build sections by id -> title
    const secMap = {};
    (sections || []).forEach((s) => (secMap[s.id] = s));
    // res.answers is { sectionKey: { qid: idx } } or maybe flat qid->idx
    // Try to detect shape
    const answers = res.answers || {};
    // Build per-section stats
    const perSection = {};

    // If answers keyed by sectionKey, we follow that; else try to map answers by qid across sections
    const isBySection = Object.keys(answers).some((k) => {
      // heuristics: keys like 'gk' or uuid etc.
      const val = answers[k];
      return typeof val === "object" && Object.keys(val || {}).length > 0;
    });

    if (isBySection) {
      Object.entries(answers).forEach(([secKey, map]) => {
        const total = Object.keys(map || {}).length;
        let correct = 0;
        let wrong = 0;
        let unanswered = 0;
        Object.entries(map || {}).forEach(([qid, idx]) => {
          const q = qmap[qid];
          if (!q) {
            // can't evaluate
            return;
          }
          if (idx === undefined || idx === null) {
            unanswered++;
          } else if (q.correctIndex !== undefined && idx === q.correctIndex) {
            correct++;
          } else {
            wrong++;
          }
        });
        perSection[secKey] = {
          section_id: null,
          section_title: secKey,
          total,
          correct,
          wrong,
          unanswered,
        };
      });
    } else {
      // flat mapping: try to group by qmap[qid].section_id
      const grouped = {};
      Object.entries(answers).forEach(([qid, idx]) => {
        const q = qmap[qid];
        const sid = q?.section_id || "unknown";
        grouped[sid] = grouped[sid] || { total: 0, correct: 0, wrong: 0, unanswered: 0, title: secMap[sid]?.title || sid, id: sid };
        grouped[sid].total++;
        if (idx === undefined || idx === null) grouped[sid].unanswered++;
        else if (q && q.correctIndex !== undefined && idx === q.correctIndex) grouped[sid].correct++;
        else grouped[sid].wrong++;
      });
      Object.values(grouped).forEach((g) => {
        perSection[g.id] = {
          section_id: g.id,
          section_title: g.title,
          total: g.total,
          correct: g.correct,
          wrong: g.wrong,
          unanswered: g.unanswered,
        };
      });
    }

    return Object.values(perSection);
  }

  async function fetchRank(tid, uid, userScore) {
    try {
      if (!tid) return;

      // Count how many scored higher
      const { count: higherCount, error: higherErr } = await supabase
        .from("test_results")
        .select("*", { count: "exact", head: true })
        .eq("test_id", tid)
        .gt("score", userScore);

      if (higherErr) throw higherErr;

      // Count total participants
      const { count: totalCount, error: totalErr } = await supabase
        .from("test_results")
        .select("*", { count: "exact", head: true })
        .eq("test_id", tid);

      if (totalErr) throw totalErr;

      const rank = (higherCount || 0) + 1;
      const total = totalCount || 0;

      const percentile =
        total > 0 ? Math.round(((total - rank) / total) * 100) : 0;

      setRankInfo({
        rank,
        totalParticipants: total,
        percentile,
      });
    } catch (error) {
      console.error("Rank calculation error:", error);
    }
  }


  // Derived UI data
  // normalize answers and marked into flat structures for consistent logic
  const normalized = useMemo(() => {
    const answersRaw = result?.answers || {};
    const flat = {};
    // flatten answers whether they are section-keyed or flat
    Object.entries(answersRaw).forEach(([k, v]) => {
      if (v && typeof v === 'object' && !Array.isArray(v)) {
        Object.entries(v).forEach(([qid, val]) => {
          flat[qid] = val;
        });
      } else {
        flat[k] = v;
      }
    });

    // marked can be array of ids, or object map, or array of objects
    const markedRaw = result?.marked || [];
    const markedSet = new Set();
    if (Array.isArray(markedRaw)) {
      markedRaw.forEach((m) => {
        if (typeof m === 'string') markedSet.add(m);
        else if (m && typeof m === 'object' && m.id) markedSet.add(m.id);
      });
    } else if (markedRaw && typeof markedRaw === 'object') {
      Object.entries(markedRaw).forEach(([k, v]) => {
        if (v) markedSet.add(k);
      });
    }

    return { flatAnswers: flat, markedSet };
  }, [result]);

  // Build an orderIndex from questionsMap so we can display original test numbering to the user
  const orderIndex = useMemo(() => {
    const idx = {};
    const keys = Object.keys(questionsMap || {});
    // If questionsMap was built preserving original order, this will match the test's numbering.
    keys.forEach((k, i) => {
      idx[k] = i + 1; // 1-based numbering
    });
    return idx;
  }, [questionsMap]);

  const overall = useMemo(() => {
    if (!result) return null;
    const score = result.score ?? 0;
    const totalMarks = result.totalMarks ?? result.total_questions ?? null;
    // calculate accuracy & attempted counts
    let attempted = 0,
      correct = 0,
      wrong = 0,
      unattempted = 0;

    const flat = normalized.flatAnswers || {};

    Object.entries(flat).forEach(([qid, ansIdx]) => {
      const q = questionsMap[qid];
      // treat '', -1, null, undefined as unattempted
      const isUnattempted = ansIdx === undefined || ansIdx === null || ansIdx === "" || ansIdx === -1;
      if (isUnattempted) {
        unattempted++;
      } else {
        attempted++;
        if (q && q.correctIndex !== undefined && ansIdx === q.correctIndex) correct++;
        else wrong++;
      }
    });

    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
    return {
      score,
      totalMarks,
      attempted,
      correct,
      wrong,
      unattempted,
      accuracy,
    };
  }, [result, questionsMap, normalized]);

  // data for section bar chart
  const sectionChartData = useMemo(() => {
    if (!result || !result.summary) return [];
    return result.summary.map((s) => ({
      name: s.section_title || s.section || s.key || s.title || "Section",
      correct: s.correct || 0,
      wrong: s.wrong || 0,
      unattempted: s.unanswered || s.unanswered_count || 0,
      total: s.total || (s.correct || 0) + (s.wrong || 0) + (s.unanswered || 0),
    }));
  }, [result]);

  // per-question list (with status)
  const questionList = useMemo(() => {
    if (!result) return [];
    const flat = normalized.flatAnswers || {};

    // Build union of question IDs from flat answers and questionsMap to include unanswered ones
    const answerIds = Object.keys(flat);
    const questionIds = Object.keys(questionsMap || {});
    const unionIds = Array.from(new Set([...questionIds, ...answerIds]));

    const list = unionIds.map((qid, listIdx) => {
      const q = questionsMap[qid] || {};
      const your = flat.hasOwnProperty(qid) ? flat[qid] : undefined; // explicit undefined if not present
      const isUnattempted = your === undefined || your === null || your === "" || your === -1;
      const correct = q.correctIndex;
      const status = isUnattempted ? "unattempted" : correct !== undefined && your === correct ? "correct" : "wrong";
      const isMarked = normalized.markedSet.has(qid);
      const displayNumber = orderIndex[qid] || listIdx + 1; // prefer original order, else fallback to current index
      return {
        id: qid,
        displayNumber,
        text: q.text || q.question || `Question ${displayNumber}`,
        options: q.options || [],
        yourAnswer: your,
        correctIndex: correct,
        status,
        marked: isMarked,
        explanation: q.explanation || q.raw?.explanation || null,
      };
    });

    // apply filter
    const filtered = activeFilter === "all" ? list : list.filter((l) => (activeFilter === "marked" ? l.marked : l.status === activeFilter));
    return filtered;
  }, [result, questionsMap, activeFilter, normalized, orderIndex]);

  if (loading) {
    return (
      <div className="p-12 text-center">
        <div className="text-lg font-semibold">Loading result...</div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="p-20 text-center">
        <div className="text-xl font-semibold text-red-600">No result found for this test.</div>
        <div className="mt-4">
          <button className="px-4 py-2 bg-sky-500 text-white rounded" onClick={() => navigate(`/UPSCTests/test/${testId}`)}>
            Attempt Test
          </button>
        </div>
      </div>
    );
  }


  //Fronetend part for shubham raj only (me)
  return (
    <div className="min-h-screen bg-white text-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold">{testInfo?.title || "Test Result"}</h1>
            <p className="text-sm text-gray-500">Attempted on: {new Date(result.created_at || result.timestamp || Date.now()).toLocaleString()}</p>
          </div>

          <div className="flex items-center gap-6">
            <div className="text-right">
              <div className="text-1xl text-black ">Score</div>
              <div className="text-2xl font-bold">{overall?.score ?? 0}/{overall?.totalMarks ?? result.total_questions ?? "—"}</div>
            </div>

            <div style={{ width: 160, height: 90 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={[
                      { name: "Score", value: overall?.score ?? 0, fill: "#22c55e" },   // green
                      { name: "Remaining", value: 100 - (overall?.score ?? 0), fill: "#eab308" }, // yellow
                    ]}
                    dataKey="value"
                    innerRadius="65%"
                    outerRadius="100%"
                    paddingAngle={2}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

          </div>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="p-4 bg-indigo-50 rounded shadow">
            <div className="text-sm text-gray-600">Rank</div>
            <div className="text-xl font-bold">{rankInfo ? `${rankInfo.rank} / ${rankInfo.totalParticipants}` : "—"}</div>
            <div className="text-sm text-gray-500">{rankInfo ? `${rankInfo.percentile}% percentile` : ""}</div>
          </div>

          <div className="p-4 bg-green-50 rounded shadow">
            <div className="text-sm text-gray-600">Accuracy</div>
            <div className="text-xl font-bold">{overall?.accuracy ?? 0}%</div>
            <div className="text-sm text-gray-500">{overall?.attempted ?? 0} attempted</div>
          </div>

          <div className="p-4 bg-yellow-50 rounded shadow">
            <div className="text-sm text-gray-600">Correct</div>
            <div className="text-xl font-bold text-green-600">{overall?.correct ?? 0}</div>
            <div className="text-sm text-gray-500">Wrong: {overall?.wrong ?? 0}</div>
          </div>

          <div className="p-4 bg-gray-50 rounded shadow">
            <div className="text-sm text-gray-600">Unattempted</div>
            <div className="text-xl font-bold text-gray-700">{overall?.unattempted ?? 0}</div>
            <div className="text-sm text-gray-500">Total Q: {overall?.totalMarks ?? result.total_questions ?? "—"}</div>
          </div>
        </div>

        {/* Charts + Section performance */}
        <div className="grid grid-cols-3 gap-6 mb-6">
          <div className="col-span-2 bg-white p-4 rounded shadow">
            <h3 className="font-semibold mb-3">Section Performance</h3>
            {sectionChartData.length === 0 ? (
              <div className="text-sm text-gray-500">No section summary available.</div>
            ) : (
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={sectionChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="correct" stackId="a" fill={COLORS.correct} />
                  <Bar dataKey="wrong" stackId="a" fill={COLORS.wrong} />
                  <Bar dataKey="unattempted" stackId="a" fill={COLORS.unattempted} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>

          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold mb-3">Quick Breakdown</h3>
            <div className="mb-3">
              <div className="flex items-center justify-between">
                <span>Attempted</span>
                <span className="font-bold">{overall?.attempted ?? 0}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Correct</span>
                <span className="font-bold text-green-600">{overall?.correct ?? 0}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Wrong</span>
                <span className="font-bold text-red-600">{overall?.wrong ?? 0}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Unattempted</span>
                <span className="font-bold">{overall?.unattempted ?? 0}</span>
              </div>
            </div>

            <h4 className="font-semibold mt-3 mb-2">Distribution</h4>
            <div style={{ width: "100%", height: 180 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={[
                      { name: "Correct", value: overall?.correct ?? 0 },
                      { name: "Wrong", value: overall?.wrong ?? 0 },
                      { name: "Unattempted", value: overall?.unattempted ?? 0 },
                    ]}
                    dataKey="value"
                    innerRadius={40}
                    outerRadius={60}
                    paddingAngle={3}
                    label
                  >
                    <Cell fill={COLORS.correct} />
                    <Cell fill={COLORS.wrong} />
                    <Cell fill={COLORS.unattempted} />
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Filters + Question list */}
        <div className="bg-white p-4 rounded shadow mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex gap-2">
              {['all', 'correct', 'wrong', 'unattempted', 'marked'].map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-3 py-1 rounded ${activeFilter === f ? 'bg-sky-600 text-white' : 'bg-gray-100 text-gray-700'}`}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>

            <div className="text-sm text-gray-500">Questions: {questionList.length}</div>
          </div>

          <div className="space-y-3 max-h-96 overflow-auto">
            {questionList.map((qItem, idx) => (
              <QuestionCard
                key={qItem.id || idx}
                item={qItem}
                idx={idx}
                showExplanation
              />
            ))}

            {questionList.length === 0 && <div className="text-gray-500">No questions to show for this filter.</div>}
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            {/* Back to previous page (brings user to page before starting test) */}
            <button
              onClick={() => { const fromPath = location?.state?.from; const saved = sessionStorage.getItem(`preTestPage-${testId}`); if (fromPath) { navigate(fromPath); return; } if (saved) { navigate(saved); return; } try { navigate(-2); } catch (err) { navigate('/UPSCTests'); } }}
              className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
            >
              Back
            </button>

            {/* Full Answers Page */}
            {/* Full Answers Page */}
            <button
              onClick={() =>
                navigate(`/full-answers/${testId}`, {
                  state: {
                    result,
                    fullQuestions: Object.values(questionsMap || {}),  // <-- send questions here
                  },
                })
              }
              className="px-4 py-2 bg-indigo-600 text-white rounded"
            >
              Full Answer Page
            </button>


            {/* Reattempt Test */}
            <button
              onClick={() => navigate(`/UPSCTests/test/${testId}`)}
              className="px-4 py-2 bg-sky-500 text-white rounded"
            >
              Reattempt Test
            </button>
          </div>

          <div className="text-sm text-gray-500">Powered by your Premium Result</div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------
   Subcomponents
   ------------------------- */

function QuestionCard({ item = {}, idx = 0, showExplanation = true }) {
  // item: { id, text, options, yourAnswer, correctIndex, status, marked }
  const [open, setOpen] = useState(false);

  const badgeColor = (it) => {
    if (it.marked) return "bg-yellow-300 text-black";
    if (it.status === "correct") return "bg-green-200 text-green-800";
    if (it.status === "wrong") return "bg-red-200 text-red-800";
    if (it.status === "unattempted") return "bg-gray-200 text-gray-800";
    return "bg-gray-200 text-gray-800";
  };

  return (
    <div className="border rounded p-3">
      <div className="flex justify-between items-start">
        <div>
          <div className="font-semibold">{item.displayNumber}. {item.text}</div>

        </div>

        <div className="flex items-center gap-2">
          <div className={`px-2 py-1 rounded text-xs ${badgeColor(item)}`}>
            {item.marked ? "Marked" : item.status || "—"}
          </div>
          <button onClick={() => setOpen((o) => !o)} className="px-2 py-1 bg-sky-100 rounded text-sm">
            {open ? "Hide" : "View"}
          </button>
        </div>
      </div>

      {open && (
        <div className="mt-3">
          <div className="grid gap-2">
            {(item.options || []).map((opt, i) => {
              const isYour = i === item.yourAnswer;
              const isCorrect = i === item.correctIndex;
              return (
                <div
                  key={i}
                  className={`p-2 rounded border ${isCorrect ? "bg-green-50 border-green-300" : isYour ? "bg-sky-50 border-sky-200" : "bg-white"}`}
                >
                  <div className="flex justify-between">
                    <div>
                      <span className="font-medium mr-2">{String.fromCharCode(65 + i)}.</span>
                      <span>{opt}</span>
                    </div>
                    <div className="text-sm">
                      {isCorrect && <span className="text-green-600">Correct</span>}
                      {!isCorrect && isYour && <span className="text-red-600">Your answer</span>}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {showExplanation && (
            <div className="mt-3 p-3 bg-gray-50 rounded">
              <div className="text-sm text-gray-600">Explanation:</div>
              <div className="mt-1 text-sm text-gray-800">{item.explanation || "No explanation provided."}</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
