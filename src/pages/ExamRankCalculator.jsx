import { useState } from "react";

export default function ExamRankCalculator() {
  const [exam, setExam] = useState("");
  const [url, setUrl] = useState("");
  const [language, setLanguage] = useState("");
  const [category, setCategory] = useState("General");
  const [result, setResult] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!exam || !url || !language || !category) {
      alert("⚠️ Please fill in all fields!");
      return;
    }
    // Demo: Random result generation
    const rank = Math.floor(Math.random() * 5000) + 1;
    setResult(rank);
  };

  return (
    <div className="min-h-screen bg-[#e9f0ff] flex flex-col md:justify-center lg:justify-center items-center ">
      {/* Container */}
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center">
        {/* --- Left Section --- */}
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            Exams Rank <br />
            <span className="text-blue-600 relative">
              Predictor 2025
              <span className="absolute left-0 bottom-0 w-full h-[5px] bg-yellow-400 rounded-full"></span>
            </span>
          </h1>

          <ul className="mt-8 space-y-4 text-gray-700 text-lg">
            <li className="flex items-start gap-3">
              <span className="text-blue-600 text-xl">✔</span>
              Check marks using official answer keys.
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-600 text-xl">✔</span>
              Predict rank based on the obtained marks.
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-600 text-xl">✔</span>
              Analyze your performance accurately.
            </li>
          </ul>

          {/* ✅ Updated Image Section */}
          <div className="mt-1 flex justify-center md:justify-start">
            <img
            src="https://img.freepik.com/free-photo/young-happy-students-discussing-project-laptop_1262-14915.jpg"
            alt="Students"
            className="rounded-2xl shadow-lg w-96 mt-8 hidden md:block"
          />
          </div>
        </div>

        {/* --- Right Section (Form) --- */}
        <div className="bg-white p-8 rounded-2xl shadow-xl">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
            Rank Predictor
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Exam Name */}
            <div>
              <label className="block text-gray-700 mb-1 font-medium">
                Your Attempted Exam <span className="text-red-500">*</span>
              </label>
              <select
                value={exam}
                onChange={(e) => setExam(e.target.value)}
                className="w-full p-3 border rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                <option value="">Select Your Given Exam</option>
                <option value="SSC">SSC</option>
                <option value="UPSC">UPSC</option>
                <option value="Railway">Railway</option>
                <option value="Defence">Defence</option>
                <option value="Bank">Bank</option>
              </select>
            </div>

            {/* URL */}
            <div>
              <label className="block text-gray-700 mb-1 font-medium">
                Answer Key URL <span className="text-red-500">*</span>
              </label>
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Paste Here"
                className="w-full p-3 border rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            {/* Language */}
            <div>
              <label className="block text-gray-700 mb-1 font-medium">
                Attempt Language
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full p-3 border rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                <option value="">Select Language</option>
                <option value="English">English</option>
                <option value="Hindi">Hindi</option>
              </select>
            </div>

            {/* Category */}
            <div>
              <label className="block text-gray-700 mb-1 font-medium">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full p-3 border rounded-lg bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                <option value="General">General</option>
                <option value="OBC">OBC</option>
                <option value="SC">SC</option>
                <option value="ST">ST</option>
                <option value="EWS">EWS</option>
              </select>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all"
            >
              Check Rank
            </button>
          </form>

          {/* Result */}
          {result && (
            <div className="mt-6 text-center text-gray-900">
              <h3 className="text-xl font-bold text-green-600">
                🎉 Your Predicted Rank: {result}
              </h3>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
