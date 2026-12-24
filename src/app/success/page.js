"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {EXPERTISE_SLIDES} from "@/content_file/coroselImages.js"
const MAP_EMBED_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.5508738089147!2d73.4292986740125!3d21.13046468428002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be078ce451f1b81%3A0xcb2a8caaa4bde2d8!2sP%20P%20Savani%20Vidhyamandir%20-%20Vyara!5e0!3m2!1sen!2sin!4v1798052260571!5m2!1sen!2sin";

const MAP_EXTERNAL_URL =
  "https://www.google.com/maps/search/?api=1&query=P+P+Savani+Vidhyamandir+-+Vyara";

const SYLLABUS_MAP = {
  "Class 5": {
    gujarati: "/syllabus/guj/TTS-syllabus-gu-5.pdf",
    english: "/syllabus/english/TTS-syllabus-en-5.pdf",
  },
  "Class 6": {
    gujarati: "/syllabus/guj/TTS-syllabus-gu-6.pdf",
    english: "/syllabus/english/TTS-syllabus-en-6.pdf",
  },
  "Class 7": {
    gujarati: "/syllabus/guj/TTS-syllabus-gu-7.pdf",
    english: "/syllabus/english/TTS-syllabus-en-7.pdf",
  },
  "Class 8": {
    gujarati: "/syllabus/guj/TTS-syllabus-gu-8.pdf",
    english: "/syllabus/english/TTS-syllabus-en-8.pdf",
  },
  "Class 9": {
    gujarati: "/syllabus/guj/TTS-syllabus-gu-9.pdf",
    english: "/syllabus/english/TTS-syllabus-en-9.pdf",
  },
  "Class 10": {
    gujarati: "/syllabus/guj/TTS-syllabus-gu-10.pdf",
    english: "/syllabus/english/TTS-syllabus-en-10.pdf",
  },
};

// const EXPERTISE_SLIDES = [
//   {
//     image: "/Images/corosel/img1.jpg",
//     title: "Advanced Computer Lab",
//     description:
//       "Modern Computer Lab with Advanced Technology!Empowering Students with Practical Digital Skills.",
//   },
//   {
//     image: "/Images/corosel/img2.jpg",
//     title: "Dedicated Dance Room",
//     description:
//       "Dedicated Dance Room for Creative Expression!Encouraging Students to Explore Talent, Rhythm & Confidence.",
//   },
//   {
//     image: "/Images/corosel/img3.jpg",
//     title: "Biology Laboratory",
//     description:
//       "Well-Equipped Biology Laboratory for Practical Learning!Explore Life Sciences Through Experiments & Discovery.",
//   },
//   {
//     image: "/Images/corosel/img4.jpg",
//     title: "Physics Laboratory",
//     description:
//       "Advanced Physics Laboratory for Hands-On Learning!Discover the Laws of Nature Through Experiments & Innovation.",
//   },
//   {
//     image: "/Images/corosel/img5.jpg",
//     title: "Chemistry Laboratory",
//     description:
//       "🧪 Well-Equipped Chemistry Laboratory for Practical Learning!Explore Chemical Reactions Through Experiments & Scientific Discovery.",
//   },
// ];

function getSyllabusPdf(className, mediumName) {
  const normalizedClass = String(className || "").trim();
  const normalizedMedium = String(mediumName || "").trim().toLowerCase();

  const classMap = SYLLABUS_MAP[normalizedClass];
  if (!classMap) return null;

  if (normalizedMedium.includes("guj")) return classMap.gujarati;
  if (normalizedMedium.includes("eng")) return classMap.english;

  return classMap[normalizedMedium] || null;
}

const ExpertiseImagesOnly = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % EXPERTISE_SLIDES.length);
    }, 3500);

    return () => clearInterval(timer);
  }, []);

  const current = EXPERTISE_SLIDES[activeIndex];

  return (
    <div className="w-full text-center text-black">
      <div className="relative h-52 w-full overflow-hidden">
        {EXPERTISE_SLIDES.map((slide, idx) => (
          <img
            key={slide.image}
            src={slide.image}
            alt={slide.title}
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
              idx === activeIndex
                ? "scale-100 opacity-100"
                : "scale-105 opacity-0 pointer-events-none"
            }`}
          />
        ))}
      </div>

      <p className="mt-2 text-sm font-bold">{current.title}</p>
      <p className="mt-0.5 text-xs text-blue-950">{current.description}</p>
    </div>
  );
};

const SuccessContent = () => {
  const searchParams = useSearchParams();
  const studentName = searchParams.get("name") || "Student";
  const studentClass = searchParams.get("class") || "-";
  const studentMedium = searchParams.get("medium") || "-";
  const syllabusUrl = getSyllabusPdf(studentClass, studentMedium);

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-[url('/Images/mbg.png')] bg-cover bg-center bg-no-repeat md:bg-[url('/Images/dbg.png')]">
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-start px-4 pt-8 pb-12 sm:pt-12">
        <div className="flex w-full max-w-md flex-col gap-6">
          {/* Top Student Card */}
          <div className="w-full rounded-3xl border border-white/50 bg-white/75 p-6 text-slate-800 shadow-2xl backdrop-blur-md sm:p-8">
            <h1 className="text-center text-2xl font-bold text-slate-900">
              Thank you for registration
            </h1>
            <p className="mt-1 text-center text-sm text-slate-600">
              Welcome,{" "}
              <span className="font-semibold text-slate-900">{studentName}</span>!
            </p>

            <div className="mt-6 space-y-3 text-sm">
              <div className="flex items-center justify-between border-b border-slate-900/10 pb-2">
                <span className="font-medium text-slate-600">Name</span>
                <span className="font-semibold text-slate-900">{studentName}</span>
              </div>

              <div className="flex items-center justify-between border-b border-slate-900/10 pb-2">
                <span className="font-medium text-slate-600">Class</span>
                <span className="font-semibold text-slate-900">{studentClass}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="font-medium text-slate-600">Medium</span>
                <span className="font-semibold text-slate-900">{studentMedium}</span>
              </div>
            </div>
          </div>

          {/* Class + Medium Syllabus Download Section */}
          <div className="w-full rounded-2xl border border-white/40 bg-white/70 p-5 text-sm text-slate-800 shadow-lg backdrop-blur-md">
            <h2 className="text-base font-bold text-slate-900">
              Exam Syllabus PDF
            </h2>

            {syllabusUrl ? (
              <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                <a
                  href={syllabusUrl}
                  download
                  className="flex-1 rounded-xl bg-slate-900 px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  Download ({studentClass} · {studentMedium})
                </a>
                <a
                  href={syllabusUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-slate-900/20 bg-white/85 px-4 py-2.5 text-center text-sm font-semibold text-slate-900 transition hover:bg-white"
                >
                  View PDF
                </a>
              </div>
            ) : (
              <p className="mt-2 text-sm text-slate-600">
                there is no Syllabus for these clas
              </p>
            )}
          </div>

          {/* Exam Center Google Map */}
          <div className="w-full overflow-hidden rounded-2xl border border-white/40 bg-white/70 p-4 text-slate-800 shadow-lg backdrop-blur-md">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h2 className="text-base font-bold text-slate-900">
                Exam Center Location
              </h2>
              <a
                href={MAP_EXTERNAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-slate-900 px-3 py-1 text-xs font-semibold text-white transition hover:bg-slate-800"
              >
                Open Map
              </a>
            </div>

            <div className="h-60 w-full overflow-hidden rounded-xl border border-slate-900/10">
              <iframe
                src={MAP_EMBED_SRC}
                title="P P Savani Vidhyamandir - Vyara Location"
                className="h-full w-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>

          {/* Cardless Auto-Animated Images + Text */}
          <ExpertiseImagesOnly />
        </div>
      </div>
    </main>
  );
};

const SuccessPage = () => {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <SuccessContent />
    </Suspense>
  );
};

export default SuccessPage;