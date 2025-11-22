// src/admin/Sections.jsx
import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { useSearchParams } from "react-router-dom";

export default function Sections() {
  const [params] = useSearchParams();
  const testId = params.get("test");

  const [sections, setSections] = useState([]);
  const [test, setTest] = useState(null);

  const [title, setTitle] = useState("");
  const [key, setKey] = useState("");
  const [pos, setPos] = useState(2);
  const [neg, setNeg] = useState(-0.5);

  useEffect(() => {
    if (testId) load();
  }, [testId]);

  async function load() {
    const { data: t } = await supabase
      .from("tests")
      .select("*")
      .eq("id", testId)
      .single();

    setTest(t);

    const { data } = await supabase
      .from("sections")
      .select("*")
      .eq("test_id", testId)
      .order("position");

    setSections(data || []);
  }

  async function addSection() {
    if (!key || !title) return alert("Key & title required");

    await supabase.from("sections").insert([
      {
        test_id: testId,
        key,
        title,
        positive_mark: pos,
        negative_mark: neg,
      },
    ]);

    setKey("");
    setTitle("");
    setPos(2);
    setNeg(-0.5);

    load();
  }

  async function remove(id) {
    if (!confirm("Delete section?")) return;
    await supabase.from("sections").delete().eq("id", id);
    load();
  }

  if (!testId)
    return (
      <div className="p-10 text-white bg-gray-900 min-h-screen">
        Select a test to manage sections.<br />
        Example: <code>?test=your-test-id</code>
      </div>
    );

  return (
    <div className="p-10 bg-gray-900 min-h-screen text-white">

      <h2 className="text-3xl font-bold mb-6 text-blue-400">
        Sections for {test?.title}
      </h2>

      {/* Input Box Container */}
      <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 mb-8">

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">

          <input
            placeholder="Key (gk, maths)"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            className="p-3 bg-gray-700 text-white border border-gray-600 rounded-lg placeholder-gray-400"
          />

          <input
            placeholder="Section Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="p-3 bg-gray-700 text-white border border-gray-600 rounded-lg placeholder-gray-400"
          />

          <input
            placeholder="Positive Mark"
            value={pos}
            onChange={(e) => setPos(e.target.value)}
            className="p-3 bg-gray-700 text-white border border-gray-600 rounded-lg placeholder-gray-400"
          />

          <input
            placeholder="Negative Mark"
            value={neg}
            onChange={(e) => setNeg(e.target.value)}
            className="p-3 bg-gray-700 text-white border border-gray-600 rounded-lg placeholder-gray-400"
          />

        </div>

        <button
          onClick={addSection}
          className="mt-4 bg-green-600 hover:bg-green-700 px-5 py-3 text-white text-lg font-semibold rounded-lg shadow"
        >
          Add Section
        </button>
      </div>

      {/* Section List */}
      <div className="space-y-4">
        {sections.map((s) => (
          <div
            key={s.id}
            className="p-4 bg-gray-800 border border-gray-700 rounded-xl shadow flex justify-between items-center"
          >
            <div>
              <div className="font-bold text-lg">
                {s.title}{" "}
                <span className="text-sm text-gray-400">({s.key})</span>
              </div>
              <div className="text-sm text-gray-400">
                +{s.positive_mark} / {s.negative_mark}
              </div>
            </div>

            <div className="flex gap-3">
              <a
                href={`/admin/questions?section=${s.id}&test=${testId}`}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
              >
                Open Questions
              </a>

              <button
                onClick={() => remove(s.id)}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg"
              >
                Delete
              </button>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}
