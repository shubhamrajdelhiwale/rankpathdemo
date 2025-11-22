import React from "react";

export default function PdfReader({ selectedPdf, setCurrentPage }) {
  if (!selectedPdf) {
    return (
      <div className="text-center mt-20 text-gray-300">
        <p>No PDF selected.</p>
        <button
          onClick={() => setCurrentPage("E-Books")}
          className="mt-4 bg-blue-600 px-4 py-2 rounded-md text-white hover:bg-blue-700"
        >
          Go Back to Ebooks
        </button>
      </div>
    );
  }

  return (
    <div className="w-full h-[calc(100vh-4rem)] bg-[#0d1321]">
      <iframe
        src={selectedPdf}
        title="PDF Viewer"
        className="w-full h-full border-none"
      ></iframe>
    </div>
  );
}
