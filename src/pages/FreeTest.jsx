import React from "react";

const tests = [
  {
    title: "All India SSC CHSL: Ultimate Live Test - 4",
    questions: 100,
    time: "60 Mins",
    marks: 200,
    date: "5 Nov, 9:00 to 6 Nov, 21:00",
    lang: "English, Hindi",
    free: true,
    live: true,
    button: "Register",
  },
  {
    title: "SSC CHSL 2025: Most Difficult General Intelligence and Reasoning PYQ Live Test",
    questions: 25,
    time: "18 Mins",
    marks: 50,
    date: "1 Nov, 9:00 to 3 Nov, 21:00",
    lang: "English, Hindi",
    free: true,
    live: true,
    button: "Start Now",
  },
  {
    title: "SSC CHSL 2025: Most Difficult Computer Awareness PYQ Live Test",
    questions: 25,
    time: "12 Mins",
    marks: 50,
    date: "1 Nov, 9:00 to 3 Nov, 21:00",
    lang: "English, Hindi",
    free: true,
    live: true,
    button: "Start Now",
  },
  {
    title: "SSC CHSL 2025: Most Difficult English (Vocabulary) PYQ Live Test",
    questions: 25,
    time: "12 Mins",
    marks: 50,
    date: "4 Nov, 9:00 to 6 Nov, 21:00",
    lang: "English",
    free: true,
    live: true,
    button: "Register",
  },
  {
    title: "SSC CHSL 2025: Most Difficult General Knowledge PYQ Live Test",
    questions: 25,
    time: "10 Mins",
    marks: 50,
    date: "1 Nov, 9:00 to 3 Nov, 21:00",
    lang: "English, Hindi",
    free: true,
    live: true,
    button: "Start Now",
  },
  {
    title: "SSC CHSL 2025: Most Difficult English (Grammar) PYQ Live Test",
    questions: 25,
    time: "12 Mins",
    marks: 50,
    date: "31 Oct, 9:00 to 2 Nov, 21:00",
    lang: "English",
    free: true,
    live: true,
    button: "Start Now",
  },
  // Extra exams for variety:
  {
    title: "Bank PO 2025: Advanced Quantitative Aptitude Live Test",
    questions: 35,
    time: "25 Mins",
    marks: 70,
    date: "6 Nov, 9:00 to 8 Nov, 21:00",
    lang: "English, Hindi",
    free: true,
    live: true,
    button: "Start Now",
  },
  {
    title: "Railways NTPC 2025: Full Syllabus Practice Live Test",
    questions: 100,
    time: "60 Mins",
    marks: 100,
    date: "3 Nov, 9:00 to 5 Nov, 21:00",
    lang: "English, Hindi",
    free: true,
    live: true,
    button: "Register",
  },
  {
    title: "NDA 2025: Mathematics Ultimate Live Test",
    questions: 120,
    time: "150 Mins",
    marks: 300,
    date: "10 Nov, 9:00 to 11 Nov, 21:00",
    lang: "English",
    free: true,
    live: true,
    button: "Register",
  },
];

export default function FreeTest() {
  return (
    <div className="w-full bg-gray-50 min-h-screen py-10 px-4 md:px-10">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font md:text-4xl font-semibold"><span className="text-green-900">Free Tests</span>
        </h2>
        <button className="text-sky-500 text-sm md:text-base font-medium hover:underline">
          View All
        </button>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {tests.map((test, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex flex-col justify-between transition hover:shadow-lg"
          >
            <div>
              <div className="flex items-center gap-2 mb-3">
                {test.live && (
                  <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded-md font-semibold">
                    ● LIVE TEST
                  </span>
                )}
                {test.free && (
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-md font-semibold">
                    FREE
                  </span>
                )}
              </div>

              <h3 className="font-medium text-gray-800 text-sm md:text-base leading-snug mb-3">
                {test.title}
              </h3>

              <div className="text-gray-500 text-sm space-x-2 mb-2">
                <span>📄 {test.questions} Questions</span>
                <span>• ⏱ {test.time}</span>
                <span>• 🏆 {test.marks} Marks</span>
              </div>

              <div className="text-gray-500 text-sm mb-3">
                📅 {test.date}
              </div>
            </div>

            <div className="flex justify-between items-center mt-auto pt-3">
              <button
                className={`${
                  test.button === "Register"
                    ? "bg-green-500 hover:bg-green-600"
                    : "bg-sky-500 hover:bg-sky-600"
                } text-white text-sm font-medium px-4 py-2 rounded-lg transition`}
              >
                {test.button}
              </button>
              <p className="text-xs text-gray-400">{test.lang}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
