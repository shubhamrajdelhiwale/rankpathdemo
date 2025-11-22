// src/admin/TestEditor.jsx
import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";

export default function TestEditor({ test = null, onDone }) {

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("UPSC");
  const [timeLimitMin, setTimeLimitMin] = useState(120);
  const [totalMarks, setTotalMarks] = useState(200);
  const [language, setLanguage] = useState("English");

  const CATEGORIES = [
    "UPSC",
    "SSC",
    "Banking",
    "Teaching",
    "Railway",
    "Police",
    "Defence",
    "State Exams",
    "Other"
  ];

  useEffect(() => {
    if (test) {
      setTitle(test.title || "");
      setCategory(test.category || "UPSC");
      setTimeLimitMin((test.time_limit || 0) / 60);
      setTotalMarks(test.total_marks || 200);
      setLanguage(test.language || "English");
    }
  }, [test]);

  async function handleSubmit(e) {
    e.preventDefault();

    const payload = {
      title: title.trim(),
      category,
      time_limit: Number(timeLimitMin) * 60,
      total_marks: Number(totalMarks),
      language,
    };

    if (!payload.title) {
      alert("Title is required");
      return;
    }

    if (test?.id) {
      await supabase.from("tests").update(payload).eq("id", test.id);
    } else {
      await supabase.from("tests").insert([payload]);
    }

    onDone && onDone();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">

      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        {test ? "Edit Test" : "Create New Test"}
      </h2>

      {/* Title */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Test Title
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:border-blue-500 outline-none"
          placeholder="Enter test title..."
        />
      </div>

      {/* Category & Language */}
      <div className="grid grid-cols-2 gap-4">

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Category
          </label>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-blue-400"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Language
          </label>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-blue-400"
          >
            <option value="English">English</option>
            <option value="Hindi">Hindi</option>
            <option value="Both">English + Hindi</option>
          </select>
        </div>

      </div>

      {/* Time & Marks */}
      <div className="grid grid-cols-2 gap-4">

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Time Limit (minutes)
          </label>
          <input
            type="number"
            value={timeLimitMin}
            onChange={(e) => setTimeLimitMin(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-400"
            min={1}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Total Marks
          </label>
          <input
            type="number"
            value={totalMarks}
            onChange={(e) => setTotalMarks(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-400"
            min={1}
          />
        </div>

      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-3 pt-4">

        <button
          type="button"
          onClick={onDone}
          className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700"
        >
          Cancel
        </button>

        <button
          type="submit"
          className="px-6 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white shadow"
        >
          Save Test
        </button>

      </div>
    </form>
  );
}
