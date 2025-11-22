import { useState } from "react";

export default function TypingTest() {
  const [activeTab, setActiveTab] = useState("mock");
  const [selectedTest, setSelectedTest] = useState(null);
  const [showInstructions, setShowInstructions] = useState(false);
  const [started, setStarted] = useState(false);

  const mockTests = [
    {
      id: 1,
      title: "SSC CGL Tier II MOCK Test - 01",
      questions: 100,
      marks: 100,
      time: "15 Mins",
      free: true,
      logo: "/images/ssc_logo.png",
    },
    {
      id: 2,
      title: "SSC CGL Tier II MOCK Test - 02",
      questions: 100,
      marks: 100,
      time: "15 Mins",
      free: true,
      logo: "/images/ssc_logo.png",
    },
    {
      id: 3,
      title: "SSC CGL Tier II MOCK Test - 03",
      questions: 100,
      marks: 100,
      time: "15 Mins",
      free: true,
      logo: "/images/ssc_logo.png",
    },
    {
      id: 4,
      title: "SSC CGL Tier II MOCK Test - 04",
      questions: 100,
      marks: 100,
      time: "15 Mins",
      free: true,
      logo: "/images/ssc_logo.png",
    },
  ];

  // When user clicks "Start Now"
  const handleStartClick = (test) => {
    setSelectedTest(test);
    setShowInstructions(true);
  };

  // When user starts test after reading instructions
  const handleStartTest = () => {
    setShowInstructions(false);
    setStarted(true);
    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen();
    }
  };

  // When test ends
  const handleExit = () => {
    setStarted(false);
    setSelectedTest(null);
    if (document.exitFullscreen) {
      document.exitFullscreen();
    }
  };

  // ==============================
  // STEP 1: Typing Test List
  // ==============================
  if (!showInstructions && !started) {
    return (
      <div className="min-h-screen bg-[#0d1321] text-white p-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex gap-4 border-b border-gray-600 mb-6">
            <button
              onClick={() => setActiveTab("mock")}
              className={`pb-2 px-4 text-lg font-semibold ${
                activeTab === "mock"
                  ? "border-b-2 border-blue-400 text-blue-400"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Mock Tests
            </button>
            <button
              onClick={() => setActiveTab("pytt")}
              className={`pb-2 px-4 text-lg font-semibold ${
                activeTab === "pytt"
                  ? "border-b-2 border-blue-400 text-blue-400"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              PYTT
            </button>
          </div>

          <h1 className="text-center text-2xl font-bold mb-8">Typing Test</h1>

          {activeTab === "mock" && (
            <div className="space-y-4">
              {mockTests.map((test) => (
                <div
                  key={test.id}
                  className="flex items-center justify-between bg-[#1a2333] border border-gray-700 rounded-xl p-4 hover:shadow-lg transition-all"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={test.logo}
                      alt={test.title}
                      className="w-14 h-14 rounded-full border border-gray-500"
                    />
                    <div>
                      <h2 className="font-semibold text-lg">{test.title}</h2>
                      <p className="text-gray-400 text-sm mt-1 flex items-center gap-4">
                        <span>📘 {test.questions} Questions</span>
                        <span>📝 {test.marks} Marks</span>
                        <span>⏱ {test.time}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    {test.free && (
                      <span className="bg-green-500 text-white px-2 py-1 rounded-md text-sm font-semibold">
                        Free
                      </span>
                    )}
                    <button
                      onClick={() => handleStartClick(test)}
                      className="bg-sky-200 text-black font-semibold px-5 py-2 rounded-md hover:bg-sky-300"
                    >
                      Start Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "pytt" && (
            <div className="text-center text-gray-400 mt-10">
              <p>No PYTT tests available yet.</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ==============================
  // STEP 2: Instructions Modal
  // ==============================
  if (showInstructions && selectedTest) {
    return (
      <div className="fixed inset-0 flex justify-center items-center bg-black/70 z-50">
        <div className="bg-[#1b2235] p-8 rounded-2xl shadow-lg w-[700px] text-white">
          <h2 className="text-2xl font-bold mb-4">Instructions</h2>
          <p className="font-semibold mb-3">
            Please read the following instructions carefully.
          </p>
          <ul className="list-decimal ml-5 space-y-2 text-gray-300">
            <li>The Test is for 15 minutes duration.</li>
            <li>The Test is case sensitive.</li>
            <li>Do not give extra space between the words.</li>
            <li>The passage should be typed only once.</li>
            <li>You may use spare time for checking and correction.</li>
            <li>
              When time finishes, your work will automatically be submitted.
            </li>
            <li>Use Backspace and Arrow keys for corrections.</li>
          </ul>

          <div className="flex justify-center mt-6">
            <button
              onClick={handleStartTest}
              className="bg-sky-400 hover:bg-sky-500 text-black px-6 py-2 rounded-md font-semibold"
            >
              Start Test
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==============================
  // STEP 3: Actual Typing Test Screen
  // ==============================
  if (started && selectedTest) {
    return (
      <div className="bg-[#0d1321] min-h-screen text-white flex flex-col">
        <div className="flex justify-between items-center bg-[#1a2333] px-6 py-3">
          <h1 className="text-lg font-semibold">{selectedTest.title}</h1>
          <div className="bg-[#10182c] px-4 py-2 rounded-lg text-center">
            <p className="text-gray-300 text-sm">Time Left</p>
            <p className="text-2xl font-semibold">00:14:58</p>
          </div>
          <button
            onClick={handleExit}
            className="bg-red-500 px-4 py-2 rounded-lg font-semibold"
          >
            Exit
          </button>
        </div>

        <div className="flex-1 grid grid-cols-3 gap-4 p-6">
          <div className="col-span-2 bg-[#1b2235] p-4 rounded-xl overflow-y-auto">
            <p className="text-blue-400 font-semibold text-center mb-2">
              Language: English
            </p>
            <p className="text-gray-200 leading-relaxed">
              Kerala's decision to amend the Wildlife (Protection) Act 1972 marks
              a turning point in the federal discourse on environmental
              governance...
            </p>
          </div>

          <div className="bg-[#1b2235] p-4 rounded-xl flex flex-col items-center justify-center">
            <img
              src="/images/profile.png"
              alt="User"
              className="w-24 h-24 rounded-full mb-3"
            />
            <h3 className="text-lg font-semibold">Shubham</h3>
            <p className="text-gray-400 text-sm mb-4">UR (Unreserved)</p>
            <button className="bg-sky-400 text-black px-6 py-2 rounded-md font-semibold hover:bg-sky-500">
              Submit
            </button>
          </div>
        </div>

        <div className="p-6">
          <textarea
            placeholder="Start typing here..."
            className="w-full bg-[#1b2235] p-4 rounded-xl text-white resize-none h-[180px] border border-gray-600 outline-none"
          />
        </div>
      </div>
    );
  }
}
