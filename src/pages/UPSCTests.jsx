import React, { useEffect, useState } from "react";
import { Routes, Route, Link, useParams } from "react-router-dom";
import { supabase } from "../supabaseClient";
import TestRunner from "./TestRunner";
import ResultPage from "./ResultPage";

function UPSCOnlyTests() {
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUPSC() {
      setLoading(true);

      const { data, error } = await supabase
        .from("tests")
        .select("*")
        .eq("category", "UPSC")
        .order("created_at", { ascending: false });

      if (!error) setTests(data);
      setLoading(false);
    }

    loadUPSC();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl">
        Loading UPSC Tests...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-12 text-black">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-[#0a2540] mb-10 text-center">
          UPSC CSE Mock Tests & Practice Series
        </h1>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tests.map((test) => (
            <article
              key={test.id}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-medium text-gray-800 text-base md:text-lg mb-3">
                  {test.title}
                </h3>

                <div className="text-gray-500 text-sm mb-3">
                  📄 {test.total_questions || "--"} Qs • ⏱ {test.time_limit || "--"} min • 🏆{" "}
                  {test.total_marks || "--"} Marks
                </div>


                <div className="text-gray-500 text-sm mb-4">
                  📅 {test.available_from || "Available Now"}
                </div>
              </div>

              <div className="flex justify-between items-center mt-auto pt-4">
                <Link to={`test/${test.id}`}>
                  <button
                    type="button"
                    className="bg-sky-500 hover:bg-sky-600 text-white text-sm font-medium px-4 py-2 rounded-lg"
                  >
                    Start Test
                  </button>
                </Link>

                <p className="text-xs text-gray-400">
                  {test.language || "English"}
                </p>
              </div>
            </article>
          ))}

          {tests.length === 0 && (
            <p className="text-center text-gray-500 col-span-full">
              No UPSC tests added yet.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function TestPage() {
  const { id } = useParams();
  return <TestRunner testId={id} />;
}

export default function UPSCTests() {
  return (
    <Routes>
      <Route path="/" element={<UPSCOnlyTests />} />
      <Route path="test/:id" element={<TestPage />} />
      <Route path="result/:id" element={<ResultPage />} />
    </Routes>
  );
}
