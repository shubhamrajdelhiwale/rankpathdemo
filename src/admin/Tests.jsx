// src/admin/Tests.jsx
import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { Link } from "react-router-dom";
import TestEditor from "./TestEditor";

export default function Tests() {
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingTest, setEditingTest] = useState(null);

  useEffect(() => {
    loadTests();
  }, []);

  async function loadTests() {
    setLoading(true);
    const { data } = await supabase
      .from("tests")
      .select("*")
      .order("created_at", { ascending: false });

    setTests(data || []);
    setLoading(false);
  }

  async function deleteTest(id) {
    if (!confirm("Are you sure you want to delete this test?")) return;

    await supabase.from("tests").delete().eq("id", id);
    loadTests();
  }

  return (
    <div className="p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Manage Tests</h1>
        <button
          onClick={() => {
            setEditingTest(null);
            setShowForm(true);
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow"
        >
          + Add New Test
        </button>
      </div>

      {/* LOADING SKELETON */}
      {loading && (
        <div className="text-gray-500 text-center py-20">Loading tests...</div>
      )}

      {/* EMPTY STATE */}
      {!loading && tests.length === 0 && (
        <div className="bg-white p-10 rounded-xl shadow text-center text-gray-500">
          No tests added yet.
        </div>
      )}

      {/* TEST LIST */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {tests.map((t) => (
          <div
            key={t.id}
            className="bg-white rounded-xl shadow p-5 flex flex-col border border-gray-100"
          >
            <h2 className="font-semibold text-lg text-gray-900 mb-2">
              {t.title}
            </h2>

            <p className="text-gray-500 text-sm mb-3">
              Category: {t.category || "N/A"}
            </p>

            <div className="text-sm text-gray-600 mb-4">
              Time:{" "}
              <span className="font-semibold">
                {(t.time_limit || 0) / 60} mins
              </span>
              <br />
              Marks:{" "}
              <span className="font-semibold">{t.total_marks || 0}</span>
            </div>

            <div className="mt-auto flex items-center justify-between gap-2">

              <a
                href={`/admin/sections?test=${t.id}`}
                className="bg-sky-500 text-white px-3 py-2 rounded text-sm"
              >
                Sections
              </a>

              <button
                onClick={() => {
                  setEditingTest(t);
                  setShowForm(true);
                }}
                className="bg-yellow-400 px-3 py-2 rounded text-sm"
              >
                Edit
              </button>

              <button
                onClick={() => deleteTest(t.id)}
                className="bg-red-500 text-white px-3 py-2 rounded text-sm"
              >
                Delete
              </button>

            </div>
          </div>
        ))}
      </div>

      {/* POPUP FORM */}
      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl w-[600px] max-w-full p-6 shadow-xl relative">

            <button
              className="absolute right-4 top-4 text-gray-500 text-xl"
              onClick={() => setShowForm(false)}
            >
              ×
            </button>

            <TestEditor
              test={editingTest}
              onDone={() => {
                setShowForm(false);
                setEditingTest(null);
                loadTests();
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
