export default function MockTests() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">Mock Tests</h1>

      <p className="text-gray-600 mb-6">
        Attempt full-length and sectional mock tests designed to boost your exam preparation.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 shadow rounded-2xl p-6 hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-2 text-blue-500">SSC CGL Mock Test</h3>
          <p className="text-gray-500 text-sm mb-3">
            200 Questions • 2 hours
          </p>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition">
            Start Test
          </button>
        </div>

        <div className="bg-white dark:bg-gray-800 shadow rounded-2xl p-6 hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-2 text-blue-500">Bank PO Practice Test</h3>
          <p className="text-gray-500 text-sm mb-3">
            100 Questions • 1 hour
          </p>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition">
            Start Test
          </button>
        </div>

        <div className="bg-white dark:bg-gray-800 shadow rounded-2xl p-6 hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-2 text-blue-500">Railway NTPC Mock Test</h3>
          <p className="text-gray-500 text-sm mb-3">
            120 Questions • 90 mins
          </p>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition">
            Start Test
          </button>
        </div>
      </div>
    </div>
  );
}
