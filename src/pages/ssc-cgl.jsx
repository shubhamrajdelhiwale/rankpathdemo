import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { Link } from "react-router-dom";

export default function SscCgl() {
  const [tests, setTests] = useState([]);

  useEffect(() => {
    const loadTests = async () => {
      const { data, error } = await supabase
        .from("tests")
        .select("*")
        .eq("category", "ssc-cgl")
        .order("created_at", { ascending: false });

      if (!error) setTests(data);
    };

    loadTests();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-blue-100">
      {/* HERO + STATS */}
      <header className="bg-gradient-to-r from-indigo-700 via-blue-700 to-cyan-600 text-white py-20 px-6 shadow-2xl rounded-b-3xl">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl font-extrabold tracking-wide drop-shadow-xl">
            🚀 SSC CGL Mock Test Series 2025
          </h1>
          <p className="mt-4 text-lg opacity-95 max-w-3xl mx-auto leading-relaxed">
            Full-length mock tests designed exactly like Tier-1 exam with timer,
            ranking, analytics & AIR percentile scoring.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <a
              href="#tests"
              className="px-8 py-3 bg-yellow-400 text-black font-bold rounded-xl shadow-xl hover:scale-105 transition"
            >
              View Mock Tests ⭐
            </a>
            <button className="px-8 py-3 bg-white text-indigo-700 font-bold rounded-xl shadow-xl hover:scale-105 transition">
              Download Syllabus 📄
            </button>
          </div>

          {/* STATS GLASS */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12">
            <div className="bg-black/40 backdrop-blur-xl rounded-2xl p-6 text-center shadow-xl hover:scale-105 transition border border-white/10">
              <h3 className="text-2xl font-bold">📚 50+ Mock Tests</h3>
              <p className="opacity-80">Designed by expert faculty</p>
            </div>

            <div className="bg-black/40 backdrop-blur-xl rounded-2xl p-6 text-center shadow-xl hover:scale-105 transition border border-white/10">
              <h3 className="text-2xl font-bold">⚡ Full Exam Experience</h3>
              <p className="opacity-80">Timer • Ranking • Solutions</p>
            </div>

            <div className="bg-black/40 backdrop-blur-xl rounded-2xl p-6 text-center shadow-xl hover:scale-105 transition border border-white/10">
              <h3 className="text-2xl font-bold">📊 Real Performance Stats</h3>
              <p className="opacity-80">Accuracy • Percentile • AIR</p>
            </div>
          </div>
        </div>
      </header>

      {/* TEST LIST */}
      <section id="tests" className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-extrabold mb-6 text-indigo-900">
          Available Mock Tests
        </h2>

        {tests.length === 0 ? (
          <div className="bg-white p-10 rounded-2xl shadow-xl text-center text-gray-600 text-lg">
            😕 No tests found. Import SSC-CGL mock first.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {tests.map((t) => (
              <div
                key={t.id}
                className="bg-white p-6 rounded-2xl shadow-xl border border-transparent hover:border-indigo-500 hover:shadow-2xl hover:scale-[1.02] transition-all"
              >
                <h3 className="text-xl font-bold text-gray-900">{t.title}</h3>

                <div className="grid grid-cols-3 gap-3 mt-3 text-sm text-gray-700 font-medium">
                  <span>📝 {t.total_questions} Questions</span>
                  <span>🎯 {t.total_marks} Marks</span>
                  <span>⏳ {t.time_limit} mins</span>
                </div>

                <Link
                  to={`/test/${t.id}`}
                  className="inline-block mt-5 px-6 py-3 bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold rounded-xl shadow hover:scale-[1.07] transition"
                >
                  Start Test 🚀
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
