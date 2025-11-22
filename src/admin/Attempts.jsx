// src/admin/Attempts.jsx
import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";

export default function Attempts() {
  const [attempts, setAttempts] = useState([]);
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterTest, setFilterTest] = useState("");
  const [filterScore, setFilterScore] = useState("");

  useEffect(() => {
    loadAll();
  }, []);

  async function loadAll() {
    setLoading(true);

    const [{ data: attemptsData }, { data: testsData }] = await Promise.all([
      supabase.from("attempts").select("*").order("completed_at", { ascending: false }),
      supabase.from("tests").select("*").order("created_at", { ascending: false }),
    ]);

    setAttempts(attemptsData || []);
    setTests(testsData || []);
    setLoading(false);
  }

  function getTestName(id) {
    return tests.find((t) => t.id === id)?.title || "Unknown Test";
  }

  function exportCSV() {
    const filtered = attempts.map((a) => ({
      id: a.id,
      user_id: a.user_id,
      test_title: getTestName(a.test_id),
      score: a.score,
      total_marks: a.total_marks,
      started_at: a.started_at,
      completed_at: a.completed_at,
    }));

    const csv = [
      Object.keys(filtered[0]).join(","),
      ...filtered.map((row) =>
        Object.values(row)
          .map((v) => `"${String(v ?? "").replaceAll('"', '""')}"`)
          .join(",")
      ),
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");

    a.href = url;
    a.download = "attempts.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  const filteredAttempts = attempts.filter((a) => {
    if (filterTest && a.test_id !== filterTest) return false;
    if (filterScore && a.score < Number(filterScore)) return false;
    return true;
  });

  return (
    <div className="p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">User Attempts</h1>

        <button
          onClick={exportCSV}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow"
        >
          Export CSV
        </button>
      </div>

      {/* FILTERS */}
      <div className="bg-white p-5 rounded-xl shadow mb-8 grid grid-cols-3 gap-5">

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Filter by Test</label>
          <select
            value={filterTest}
            onChange={(e) => setFilterTest(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-400 bg-white"
          >
            <option value="">All Tests</option>
            {tests.map((t) => (
              <option key={t.id} value={t.id}>
                {t.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Min Score
          </label>
          <input
            type="number"
            value={filterScore}
            onChange={(e) => setFilterScore(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-400"
            placeholder="e.g. 50"
          />
        </div>

        <div className="flex items-end">
          <button
            onClick={loadAll}
            className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg"
          >
            Reset Filters
          </button>
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-3 text-left">User</th>
              <th className="p-3 text-left">Test</th>
              <th className="p-3 text-left">Score</th>
              <th className="p-3 text-left">Started</th>
              <th className="p-3 text-left">Completed</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td
                  colSpan="5"
                  className="p-10 text-center text-gray-500"
                >
                  Loading attempts...
                </td>
              </tr>
            ) : filteredAttempts.length === 0 ? (
              <tr>
                <td
                  colSpan="5"
                  className="p-10 text-center text-gray-500"
                >
                  No attempts found.
                </td>
              </tr>
            ) : (
              filteredAttempts.map((a) => (
                <tr key={a.id} className="border-b hover:bg-gray-50">
                  <td className="p-3">{a.user_id || "Guest"}</td>
                  <td className="p-3">{getTestName(a.test_id)}</td>
                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded-full text-white text-xs font-medium 
                      ${
                        a.score >= a.total_marks * 0.7
                          ? "bg-green-500"
                          : a.score >= a.total_marks * 0.4
                          ? "bg-yellow-500"
                          : "bg-red-500"
                      }`}
                    >
                      {a.score} / {a.total_marks}
                    </span>
                  </td>
                  <td className="p-3">{a.started_at || "-"}</td>
                  <td className="p-3">{a.completed_at || "-"}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
