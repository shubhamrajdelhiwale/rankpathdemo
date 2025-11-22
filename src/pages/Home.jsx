// src/pages/Home.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
//upload temporary button 
import { uploadSetToSupabase } from "../utils/uploadSet";

export default function Home() {
  const navigate = useNavigate();

  const exams = [
    {
      img: "https://picsum.photos/seed/upsc/120/120",
      title: "UPSC CSE",
      tests: "45+ Mock Tests",
      route: "/UPSCTests",
    },
    {
      img: "https://picsum.photos/seed/ssc/120/120",
      title: "SSC CGL",
      tests: "60+ Mock Tests",
      route: "/page/ssc-tests",
    },
    {
      img: "https://picsum.photos/seed/ibps/120/120",
      title: "IBPS PO",
      tests: "50+ Mock Tests",
      route: "/page/ibps-tests",
    },
    {
      img: "https://picsum.photos/seed/rrb/120/120",
      title: "Railway RRB",
      tests: "30+ Mock Tests",
      route: "/page/rrb-tests",
    },
    {
      img: "https://picsum.photos/seed/psc/120/120",
      title: "State PSC",
      tests: "40+ Mock Tests",
      route: "/page/psc-tests",
    },
    {
      img: "https://picsum.photos/seed/defence/120/120",
      title: "Defence",
      tests: "25+ Mock Tests",
      route: "/page/defence-tests",
    },
    {
      img: "https://picsum.photos/seed/nda/120/120",
      title: "NDA",
      tests: "35+ Mock Tests",
      route: "/page/nda-tests",
    },
    {
      img: "https://picsum.photos/seed/cds/120/120",
      title: "CDS",
      tests: "40+ Mock Tests",
      route: "/page/cds-tests",
    },
    {
      img: "https://picsum.photos/seed/capf/120/120",
      title: "CAPF AC",
      tests: "25+ Mock Tests",
      route: "/page/capf-tests",
    },
    {
      img: "https://picsum.photos/seed/gate/120/120",
      title: "GATE",
      tests: "55+ Mock Tests",
      route: "/page/gate-tests",
    },
    {
      img: "https://picsum.photos/seed/neet/120/120",
      title: "NEET",
      tests: "70+ Mock Tests",
      route: "/page/neet-tests",
    },
  ];

  return (
    <div className="font-inter bg-white text-gray-800">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-white py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-poppins font-bold text-[#0a2540] leading-tight mb-6">
              Your Path to a Top Rank Starts Here
            </h1>
            <p className="text-gray-600 mb-8 text-lg">
              Practice with meticulously designed mock tests for UPSC, SSC,
              Banking, Railways, and more. Get detailed analysis and compete
              with aspirants nationwide.
            </p>
            {/* upload temporary button  */}
              <button
                onClick={uploadSetToSupabase}
                className="p-3 bg-green-600 text-white rounded"
              >
                Upload Set 1 to Supabase
              </button>
            <div className="flex gap-4 flex-wrap">
              <button
                onClick={() => navigate("/UPSCTests")}
                className="bg-[#f0b429] text-[#0a2540] font-semibold px-6 py-3 rounded-full shadow hover:bg-[#d49a1f] transition-all"
              >
                Start Free Mock Test
              </button>
              <button
                onClick={() => navigate("/page/all-exams")}
                className="border-2 border-[#0a2540] text-[#0a2540] font-semibold px-6 py-3 rounded-full hover:bg-[#0a2540] hover:text-white transition-all"
              >
                Explore All Exams
              </button>
            </div>
          </div>
          <div className="text-center">
            <img
              src="https://fastly.picsum.photos/id/551/600/400.jpg?hmac=TBhfUn54apqmOdELI27Bnd72aYiQOaS8Y45Fip9oQCU"
              alt="Student celebrating exam success"
              className="rounded-xl shadow-md animate-float mx-auto"
            />
          </div>
        </div>
      </section>

      {/* Featured Exams Section */}
      <section className="py-20 max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-poppins font-bold text-[#0a2540]">
            Featured Exams
          </h2>
          <p className="text-gray-600 mt-3">
            Choose from a wide range of government exams and start practicing today.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {exams.map((exam, i) => (
            <div
              key={i}
              className="bg-white border border-gray-200 rounded-xl text-center p-8 shadow-sm hover:shadow-lg hover:border-[#f0b429] transition-all"
            >
              <img
                src={exam.img}
                alt={exam.title}
                className="w-20 h-20 rounded-full object-cover mx-auto mb-6"
              />
              <h3 className="text-xl font-semibold text-[#0a2540] mb-2">
                {exam.title}
              </h3>
              <p className="text-gray-500 mb-5">{exam.tests}</p>
              <button
                onClick={() => navigate(exam.route)}
                className="bg-[#f0b429] text-[#0a2540] px-5 py-2 rounded-full font-semibold hover:bg-[#d49a1f] transition-all"
              >
                Start Practice
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-poppins font-bold text-[#0a2540] mb-3">
            How It Works
          </h2>
          <p className="text-gray-600 mb-12">
            Your journey to success in four simple steps.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                num: "1",
                title: "Choose Your Exam",
                desc: "Select the exam you're preparing for from our list.",
              },
              {
                num: "2",
                title: "Take a Mock Test",
                desc: "Attempt expert-designed tests that mimic real exams.",
              },
              {
                num: "3",
                title: "Analyze Performance",
                desc: "Get detailed reports and solutions instantly.",
              },
              {
                num: "4",
                title: "Improve & Repeat",
                desc: "Track progress, fix weak areas, and excel.",
              },
            ].map((step, i) => (
              <div
                key={i}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-all"
              >
                <div className="w-12 h-12 flex items-center justify-center bg-[#0a2540] text-white rounded-full font-bold text-lg mx-auto mb-4">
                  {step.num}
                </div>
                <h3 className="text-lg font-semibold text-[#0a2540] mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-poppins font-bold text-[#0a2540]">
            Why Choose RankPath?
          </h2>
          <p className="text-gray-600 mt-3">
            We provide the tools you need to excel and stay ahead of the competition.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-10">
          {[
            {
              icon: "fa-chart-line",
              title: "Detailed Analytics",
              desc: "Go beyond scores. Understand your strengths and weaknesses.",
            },
            {
              icon: "fa-trophy",
              title: "All India Rank",
              desc: "Compete with aspirants nationwide and know where you stand.",
            },
            {
              icon: "fa-language",
              title: "Bilingual Tests",
              desc: "Practice in English or Hindi—your choice, your comfort.",
            },
            {
              icon: "fa-mobile-alt",
              title: "Practice Anywhere",
              desc: "Seamless experience on desktop and mobile.",
            },
          ].map((f, i) => (
            <div key={i} className="flex gap-5 items-start">
              <i className={`fas ${f.icon} text-4xl text-[#f0b429]`}></i>
              <div>
                <h3 className="text-xl font-semibold text-[#0a2540] mb-2">
                  {f.title}
                </h3>
                <p className="text-gray-600">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-poppins font-bold text-[#0a2540]">
              Success Stories
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[ 
              {
                text: `"RankPath's mock tests were a game-changer. The detailed analysis helped me fine-tune my strategy and the All India Rank kept me motivated. I couldn't have done it without them!"`,
                img: "https://media.licdn.com/dms/image/v2/D5603AQE3OpNqtinDUg/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1695640286217?e=1764201600&v=beta&t=xHpBNJsxmV4TS62MinhRQGPDvf65BGeuycuTrYWZ77w",
                name: "Anjali Sharma",
                tag: "AIR 45, UPSC CSE 2023",
              },
              {
                text: `"The quality of questions and the exam-like interface on RankPath is unmatched. It gave me the confidence I needed to ace my SSC CGL exam. Highly recommended!"`,
                img: "https://media.licdn.com/dms/image/v2/D5603AQE3OpNqtinDUg/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1695640286217?e=1764201600&v=beta&t=xHpBNJsxmV4TS62MinhRQGPDvf65BGeuycuTrYWZ77w",
                name: "Rohan Verma",
                tag: "AIR 112, SSC CGL 2023",
              },
              {
                text: `"For a working professional like me, the mobile app was a lifesaver. I could practice anytime, anywhere. Thank you, RankPath, for making my dream of a banking job a reality."`,
                img: "https://media.licdn.com/dms/image/v2/D5603AQE3OpNqtinDUg/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1695640286217?e=1764201600&v=beta&t=xHpBNJsxmV4TS62MinhRQGPDvf65BGeuycuTrYWZ77w",
                name: "Sneha Patel",
                tag: "AIR 29, IBPS PO 2023",
              },
            ].map((t, i) => (
              <div
                key={i}
                className="bg-white p-8 rounded-xl shadow-sm border-l-4 border-[#f0b429] hover:shadow-md transition"
              >
                <p className="italic text-gray-700 mb-6">{t.text}</p>
                <div className="flex items-center gap-4">
                  <img
                    src={t.img}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-[#0a2540]">{t.name}</h4>
                    <p className="text-[#f0b429] text-sm font-medium">{t.tag}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
