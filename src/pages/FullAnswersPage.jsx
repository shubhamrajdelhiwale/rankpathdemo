import React from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";

export default function FullAnswersPage() {
  const { id: testId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const result = location.state?.result;
  const questions = location.state?.fullQuestions || {};

  if (!result || Object.keys(questions).length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-100 to-blue-100 text-gray-800 flex items-center justify-center">
        <div className="text-center">
          <div className="text-xl font-semibold text-red-600">
            No questions found.  
            Please open from Result Page.
          </div>

          <button
            className="px-5 py-2 mt-4 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition"
            onClick={() => navigate(`/UPSCTests/test/${testId}`)}
          >
            Go to Test
          </button>
        </div>
      </div>
    );
  }

  // Clean options (remove A., B., etc from text)
  function cleanOption(opt) {
    return opt.replace(/^[A-D]\.\s*/i, "").trim();
  }

  // Flatten answers
  const flatAnswers = (() => {
    const raw = result.answers || {};
    const out = {};

    Object.entries(raw).forEach(([k, v]) => {
      if (typeof v === "object" && !Array.isArray(v)) {
        Object.entries(v).forEach(([qid, ans]) => (out[qid] = ans));
      } else {
        out[k] = v;
      }
    });

    return out;
  })();

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-purple-50 to-pink-50 text-gray-800">
      <div className="max-w-6xl mx-auto px-6 py-8">

        {/* Page Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent drop-shadow">
            Full Answer Review
          </h1>

          <button
            className="px-5 py-2 bg-gray-800 text-white rounded-lg shadow hover:bg-black transition"
            onClick={() => navigate(-1)}
          >
            Back
          </button>
        </div>

        {/* Questions List */}
        <div className="space-y-8">
          {Object.entries(questions).map(([qid, q], index) => {
            const yourAns = flatAnswers[qid];
            const correct = q.correctIndex;

            return (
              <div
                key={qid}
                className="rounded-xl border border-gray-200 shadow-lg bg-white p-6 transition hover:shadow-xl"
              >
                {/* Question */}
                <div className="font-semibold mb-4 text-lg text-gray-900">
                  <span className="text-indigo-600 font-bold">{index + 1}.</span>{" "}
                  {q.text}
                </div>

                {/* Options */}
                <div className="space-y-3">
                  {(q.options || []).map((opt, idx) => {
                    const isCorrect = idx === correct;
                    const isYour = idx === yourAns;

                    return (
                      <div
                        key={idx}
                        className={`
                          p-3 rounded-lg border transition 
                          ${
                            isCorrect
                              ? "bg-green-100 border-green-400 shadow-green-200"
                              : isYour
                              ? "bg-red-100 border-red-400 shadow-red-200"
                              : "bg-gray-50 border-gray-200"
                          }
                        `}
                      >
                        <span className="font-semibold text-gray-700">
                          {String.fromCharCode(65 + idx)}.
                        </span>{" "}
                        <span className="text-gray-800">{cleanOption(opt)}</span>

                        {isCorrect && (
                          <span className="ml-2 text-green-700 font-semibold">
                            ✓ Correct
                          </span>
                        )}

                        {isYour && !isCorrect && (
                          <span className="ml-2 text-red-700 font-semibold">
                            Your Answer
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Explanation */}
                <div className="mt-5 p-4 rounded-lg bg-gradient-to-br from-gray-100 to-gray-200 border border-gray-300">
                  <div className="text-sm font-semibold text-gray-700 mb-1">
                    Explanation:
                  </div>
                  <div className="text-sm text-gray-800 leading-relaxed">
                    {q.explanation || "No explanation provided."}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
