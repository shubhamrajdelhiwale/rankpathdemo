import { useNavigate, useParams } from "react-router-dom";

export default function TestInstructions() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="p-6 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 min-h-screen">
      <header className="flex justify-between items-center border-b pb-4 mb-6">
        <div className="flex items-center gap-2">
          <img src="/logo.png" alt="RankPath Logo" className="w-10 h-10" />
          <h1 className="text-xl font-bold text-blue-600">
            RankPath
          </h1>
        </div>
        <span className="text-sm text-gray-500">Test ID: {id}</span>
      </header>

      <h2 className="text-lg font-semibold mb-3">General Instructions:</h2>

      <ol className="list-decimal list-inside space-y-2 text-sm leading-relaxed">
        <li>
          The clock will be set at the server. Once the timer runs out, your test will auto-submit.
        </li>
        <li>
          The question palette on the right shows question status using colors:
          <ul className="mt-2 ml-4 space-y-1">
            <li>⬜ Not visited</li>
            <li>🔴 Not answered</li>
            <li>🟢 Answered</li>
            <li>🟣 Marked for review</li>
            <li>🟢✔ Answered & Marked for review</li>
          </ul>
        </li>
        <li>
          Use <strong>Save & Next</strong> to go to the next question after saving your response.
        </li>
        <li>
          Use <strong>Mark for Review</strong> to revisit questions later.
        </li>
      </ol>

      <div className="mt-8 flex justify-between items-center">
        <button
          onClick={() => navigate("/mocktests")}
          className="text-blue-600 hover:underline"
        >
          ← Go Back
        </button>

        <button
          onClick={() => navigate(`/mocktests/${id}/start`)}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Start Test
        </button>
      </div>
    </div>
  );
}
