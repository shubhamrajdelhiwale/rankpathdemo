// src/admin/Dashboard.jsx
import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell
} from "recharts";

export default function Dashboard() {

  const [stats, setStats] = useState({
    tests: 0,
    questions: 0,
    attempts: 0,
    avgScore: 0,
    maxScore: 0,
  });

  const [attemptData, setAttemptData] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    let { count: testCount } = await supabase.from("tests").select("*", { count: "exact", head: true });
    let { count: sectionCount } = await supabase.from("sections").select("*", { count: "exact", head: true });
    let { count: questionCount } = await supabase.from("questions").select("*", { count: "exact", head: true });
    let { data: attempts } = await supabase.from("attempts").select("*");

    let totalScore = 0;
    let maxScore = 0;

    attempts?.forEach(a => {
      totalScore += a.score || 0;
      if (a.score > maxScore) maxScore = a.score;
    });

    setStats({
      tests: testCount || 0,
      questions: questionCount || 0,
      attempts: attempts?.length || 0,
      avgScore: attempts?.length ? (totalScore / attempts.length).toFixed(1) : 0,
      maxScore,
    });

    // Line chart data (last 10 days)
    let chartData = [];
    for (let i = 10; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const formatted = date.toISOString().split("T")[0];

      let dayAttempts = attempts?.filter(a => a.completed_at?.includes(formatted)).length || 0;

      chartData.push({ date: formatted, count: dayAttempts });
    }
    setAttemptData(chartData);
  }

  const COLORS = ["#6366F1", "#10B981", "#F59E0B", "#EF4444"];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Dashboard</h1>

      {/* TOP CARDS */}
      <div className="grid grid-cols-4 gap-6">
        
        <Card title="Total Tests" value={stats.tests} color="bg-blue-500" icon="📘" />
        <Card title="Total Questions" value={stats.questions} color="bg-indigo-500" icon="📝" />
        <Card title="Total Attempts" value={stats.attempts} color="bg-green-500" icon="🎯" />
        <Card title="Avg / Max Score" value={`${stats.avgScore} / ${stats.maxScore}`} color="bg-yellow-500" icon="⭐" />
      
      </div>

      {/* CHARTS */}
      <div className="grid grid-cols-3 gap-6 mt-10">

        {/* Line Chart */}
        <div className="bg-white shadow rounded-xl p-4 border border-gray-200">
          <h2 className="font-semibold mb-2">Daily Attempts</h2>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={attemptData}>
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="count" stroke="#6366F1" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart */}
        <div className="bg-white shadow rounded-xl p-4 border border-gray-200">
          <h2 className="font-semibold mb-2">Attempts Overview</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={attemptData}>
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#10B981" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-white shadow rounded-xl p-4 border border-gray-200">
          <h2 className="font-semibold mb-2">Section Distribution (Static)</h2>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={[
                  { name: "GK", value: 25 },
                  { name: "Maths", value: 25 },
                  { name: "Reasoning", value: 25 },
                  { name: "English", value: 25 },
                ]}
                cx="50%"
                cy="50%"
                outerRadius={70}
                fill="#8884d8"
                dataKey="value"
                label
              >
                {COLORS.map((c, i) => (
                  <Cell key={i} fill={c} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>

    </div>
  );
}

function Card({ title, value, color, icon }) {
  return (
    <div className="bg-white shadow p-5 rounded-xl border border-gray-200 flex items-center gap-4">
      <div className={`${color} text-white w-12 h-12 rounded-xl flex items-center justify-center text-2xl`}>
        {icon}
      </div>
      <div>
        <p className="text-gray-500 text-sm">{title}</p>
        <p className="text-2xl font-bold text-gray-800">{value}</p>
      </div>
    </div>
  );
}
