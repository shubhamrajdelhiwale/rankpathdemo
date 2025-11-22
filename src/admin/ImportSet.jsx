import React, { useState } from "react";
import { supabase } from "../supabaseClient";

export default function ImportSet() {
  const [log, setLog] = useState("");
  const [loading, setLoading] = useState(false);

  const append = (msg) =>
    setLog((p) => p + `[${new Date().toLocaleTimeString()}] ${msg}\n`);

  // 🔵 MAIN IMPORT FUNCTION
  const handleImport = async (setData) => {
    try {
      setLoading(true);
      setLog("");

      append("🚀 Import started…");

      // --------------------------
      // 1️⃣ Insert TEST (auto UUID)
      // --------------------------
      append("🟦 Creating test...");

      const { data: testRow, error: testErr } = await supabase
        .from("tests")
        .insert({
          title: setData.title || "New Test",
          description: setData.description || "",
          category: setData.category || "UPSC",
          total_questions: 0,
          total_marks: 0,
          time_limit: setData.time_limit || 120,
          language: "EN",
        })
        .select()
        .single();

      if (testErr) throw testErr;

      const testId = testRow.id;
      append(`🟢 Test created → ${testId}`);

      // ------------------------------------------------
      // 2️⃣ Insert SECTIONS (auto UUID for each section)
      // ------------------------------------------------
      append("🟦 Creating sections…");

      const sectionIdMap = {};

      for (let sec of setData.sections) {
        const { data: secRow, error: secErr } = await supabase
          .from("sections")
          .insert({
            test_id: testId,
            key: sec.key,
            title: sec.title,
            positive_mark: sec.positiveMark,
            negative_mark: sec.negativeMark,
            no_attempt_mark: sec.noAttemptMark,
            position: 0,
            section_key: sec.key,
          })
          .select()
          .single();

        if (secErr) throw secErr;

        sectionIdMap[sec.key] = secRow.id;
      }

      append("🟢 All sections inserted.");

      // -------------------------------------
      // 3️⃣ Insert QUESTIONS (auto UUID too)
      // -------------------------------------
      append("🟦 Inserting questions…");

      let totalQuestions = 0;
      let totalMarks = 0;

      for (let sec of setData.sections) {
        const secId = sectionIdMap[sec.key];

        for (let q of sec.questions) {
          totalQuestions++;
          totalMarks += sec.positiveMark;

          const opts = q.options || [];

          const { error: qErr } = await supabase.from("questions").insert({
            test_id: testId,
            section_id: secId,
            section_title: sec.title,
            section_key: sec.key,
            text: q.text,
            options: opts,
            option_a: opts[0] || null,
            option_b: opts[1] || null,
            option_c: opts[2] || null,
            option_d: opts[3] || null,
            correct_answer: q.correctAnswer,
            positive_mark: sec.positiveMark,
            negative_mark: sec.negativeMark,
            no_attempt_mark: sec.noAttemptMark,
            image: q.image || null,
          });

          if (qErr) throw qErr;
        }
      }

      append("🟢 All questions inserted.");

      // ------------------------------------------------
      // 4️⃣ Update TEST total_questions + total_marks
      // ------------------------------------------------
      await supabase
        .from("tests")
        .update({
          total_questions: totalQuestions,
          total_marks: totalMarks,
        })
        .eq("id", testId);

      append(`📊 Updated test summary → ${totalQuestions} Qs, ${totalMarks} marks`);

      append("🎉 IMPORT COMPLETE");

      setLoading(false);
    } catch (err) {
      console.error(err);
      append(`❌ ERROR: ${err.message}`);
      setLoading(false);
    }
  };

  // ----------------------------------------
  // UI - Upload Set File (.js or .json)
  // ----------------------------------------
  const loadFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLog("");

    append("📄 Reading file…");

    const text = await file.text();
    let data;

    try {
      if (file.name.endsWith(".js")) {
        // parse JS set file safely
        const exports = {};
        const module = { exports };
        eval(text);
        data = module.exports.default || module.exports || exports.default;
      } else {
        data = JSON.parse(text);
      }
    } catch (err) {
      append("❌ Invalid file format.");
      return;
    }

    append("🟢 File loaded. Starting import…");
    handleImport(data);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Import Test Set</h1>

      <input
        type="file"
        accept=".js,.json"
        onChange={loadFile}
        className="mb-4 border p-2"
      />

      {loading && <div className="text-blue-600 font-bold mb-2">Uploading...</div>}

      <pre className="bg-black text-green-400 p-4 rounded h-96 overflow-auto whitespace-pre-wrap">
        {log}
      </pre>
    </div>
  );
}
