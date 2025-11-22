// src/admin/Questions.jsx
import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { useSearchParams } from "react-router-dom";

export default function Questions() {
  const [params] = useSearchParams();
  const sectionId = params.get("section");
  const testId = params.get("test");
  const [section, setSection] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [text, setText] = useState("");
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [c, setC] = useState("");
  const [d, setD] = useState("");
  const [correct, setCorrect] = useState(0);
  const [bulkJson, setBulkJson] = useState("");

  useEffect(()=> { if (sectionId) load(); }, [sectionId]);

  async function load() {
    const { data: s } = await supabase.from("sections").select("*").eq("id", sectionId).single();
    setSection(s);
    const { data } = await supabase.from("questions").select("*").eq("section_id", sectionId).order("position");
    setQuestions(data || []);
  }

  async function addOne(e) {
    e.preventDefault();
    const payload = {
      test_id: testId,
      section_id: sectionId,
      text, option_a: a, option_b: b, option_c: c, option_d: d,
      correct: Number(correct)
    };
    await supabase.from("questions").insert([payload]);
    setText(""); setA(""); setB(""); setC(""); setD(""); setCorrect(0);
    load();
  }

  async function bulkImport() {
    if (!bulkJson.trim()) return alert("Paste valid JSON array");
    let arr;
    try { arr = JSON.parse(bulkJson); }
    catch(e){ return alert("Invalid JSON"); }

    // Expect array of { text, options: [a,b,c,d], correct: index }
    const toInsert = arr.map(q => ({
      test_id: testId,
      section_id: sectionId,
      text: q.text,
      option_a: q.options?.[0] || "",
      option_b: q.options?.[1] || "",
      option_c: q.options?.[2] || "",
      option_d: q.options?.[3] || "",
      correct: Number(q.correct || 0)
    }));

    // chunk insert to avoid huge queries
    const chunkSize = 200;
    for (let i = 0; i < toInsert.length; i += chunkSize) {
      const chunk = toInsert.slice(i, i + chunkSize);
      await supabase.from("questions").insert(chunk);
    }
    alert("Import done");
    setBulkJson("");
    load();
  }

  async function remove(id) {
    if (!confirm("Delete question?")) return;
    await supabase.from("questions").delete().eq("id", id);
    load();
  }

  if (!sectionId) return <div className="p-6">Open a section (from Sections manager) first.</div>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Questions — {section?.title}</h2>

      <form onSubmit={addOne} className="bg-white p-4 rounded shadow mb-6">
        <textarea value={text} onChange={e=>setText(e.target.value)} placeholder="Question text" className="w-full p-2 border rounded mb-2" rows={3} />
        <div className="grid grid-cols-2 gap-2 mb-2">
          <input value={a} onChange={e=>setA(e.target.value)} placeholder="Option A" className="p-2 border rounded" />
          <input value={b} onChange={e=>setB(e.target.value)} placeholder="Option B" className="p-2 border rounded" />
          <input value={c} onChange={e=>setC(e.target.value)} placeholder="Option C" className="p-2 border rounded" />
          <input value={d} onChange={e=>setD(e.target.value)} placeholder="Option D" className="p-2 border rounded" />
        </div>
        <div className="flex items-center gap-3">
          <label className="text-sm">Correct (0-3)</label>
          <input type="number" min="0" max="3" value={correct} onChange={e=>setCorrect(e.target.value)} className="w-20 p-2 border rounded" />
          <button className="ml-auto bg-blue-600 text-white px-4 py-2 rounded">Add Question</button>
        </div>
      </form>

      <div className="mb-6">
        <h3 className="font-semibold mb-2">Bulk JSON Import</h3>
        <textarea value={bulkJson} onChange={e=>setBulkJson(e.target.value)} placeholder='Paste JSON like [{"text":"Q","options":["a","b","c","d"],"correct":1}, ...]' className="w-full p-3 border rounded mb-2" rows={6} />
        <div className="flex gap-2">
          <button onClick={bulkImport} className="bg-green-600 text-white px-4 py-2 rounded">Import JSON</button>
        </div>
      </div>

      <div>
        <h3 className="font-semibold mb-2">Existing Questions ({questions.length})</h3>
        <div className="space-y-2">
          {questions.map(q => (
            <div key={q.id} className="p-3 bg-white rounded shadow flex justify-between items-start">
              <div>
                <div className="font-medium">{q.text}</div>
                <div className="text-sm text-gray-500 mt-1">
                  A: {q.option_a} • B: {q.option_b} • C: {q.option_c} • D: {q.option_d}
                </div>
              </div>
              <div className="flex gap-2">
                <div className="text-sm text-gray-600">Correct: {q.correct}</div>
                <button onClick={()=>remove(q.id)} className="px-2 py-1 bg-red-500 text-white rounded">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
