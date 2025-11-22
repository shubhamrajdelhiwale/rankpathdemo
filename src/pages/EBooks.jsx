import React from "react";

const ebooks = [
  {
    title: "Computer English",
    img: "https://covers.openlibrary.org/b/id/7222246-L.jpg",
    pdf: "/ebooks/computer_english.pdf",
  },
  {
    title: "Computer Hindi",
    img: "https://covers.openlibrary.org/b/id/8228691-L.jpg",
    pdf: "/public/ebooks/computer_hindi.pdf",
  },
  {
    title: "UPSI Maths",
    img: "https://covers.openlibrary.org/b/id/7222246-L.jpg",
    pdf: "/ebooks/upsi_maths.pdf",
  },
  {
    title: "UPSI Reasoning",
    img: "https://covers.openlibrary.org/b/id/8231996-L.jpg",
    pdf: "/ebooks/upsi_reasoning.pdf",
  },
  {
    title: "UPSI Hindi Book",
    img: "https://covers.openlibrary.org/b/id/8100923-L.jpg",
    pdf: "/ebooks/upsi_hindi.pdf",
  },
  {
    title: "UPSI GS",
    img: "https://covers.openlibrary.org/b/id/8091016-L.jpg",
    pdf: "/ebooks/upsi_gs.pdf",
  },
  {
    title: "CGL Practice King",
    img: "https://covers.openlibrary.org/b/id/6979861-L.jpg",
    pdf: "/ebooks/cgl_practice_king.pdf",
  },
  {
    title: "SSC 2024 Maths",
    img: "https://covers.openlibrary.org/b/id/8773031-L.jpg",
    pdf: "/ebooks/ssc_2024_maths.pdf",
  },
];

export default function EBooks({ setCurrentPage, setSelectedPdf }) {
  const handleReadNow = (pdfPath) => {
    // ✅ Use app navigation instead of full reload
    setSelectedPdf(pdfPath);
    setCurrentPage("PDF Reader");
  };

  return (
    <main className="flex-1 overflow-y-auto bg-[#0d1321] min-h-screen p-6 text-white">
      <h1 className="text-3xl font-semibold text-center mb-10">Ebooks</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {ebooks.map((book, idx) => (
          <div
            key={idx}
            className="bg-[#111831] border border-gray-700 rounded-xl overflow-hidden shadow-md hover:shadow-xl hover:scale-[1.02] transition-transform duration-300"
          >
            <img
              src={book.img}
              alt={book.title}
              className="w-full h-64 object-cover"
            />
            <div className="p-4 text-center">
              <h3 className="text-lg font-medium mb-3">{book.title}</h3>
              <button
                onClick={() => handleReadNow(book.pdf)}
                className="inline-block bg-[#1e293b] text-blue-300 border border-blue-400 px-4 py-2 rounded-md hover:bg-blue-400 hover:text-white transition-all duration-200"
              >
                Read Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
