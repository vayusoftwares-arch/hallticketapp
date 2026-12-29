"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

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

const STATS = [
  { value: 40, suffix: "+", label: "Experienced Teachers" },
  { value: 7, suffix: "+", label: "Modern Labs & Facilities" },
  { value: 100, suffix: "%", label: "Safe & CCTV Campus" },
  { value: 3000, suffix: "+", label: "Students Growing Together" },
];

function getSyllabusPdf(className, mediumName) {
  const normalizedClass = String(className || "").trim();
  const normalizedMedium = String(mediumName || "").trim().toLowerCase();

  const classMap = SYLLABUS_MAP[normalizedClass];
  if (!classMap) return null;

  if (normalizedMedium.includes("guj")) return classMap.gujarati;
  if (normalizedMedium.includes("eng")) return classMap.english;

  return classMap[normalizedMedium] || null;
}

const CounterItem = ({ value, suffix, label, start }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    const duration = 1200;
    const startTime = performance.now();

    const animate = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * value));

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(value);
      }
    };

    requestAnimationFrame(animate);
  }, [start, value]);

  return (
    <div className="flex flex-col items-center justify-center rounded-xl bg-white/60 px-2 py-3 text-center">
      <p className="text-2xl font-extrabold text-slate-900">
        {count}
        {suffix}
      </p>
      <p className="mt-0.5 text-[11px] font-medium leading-tight text-slate-700">
        {label}
      </p>
    </div>
  );
};

const TrustStatsStrip = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full rounded-2xl border border-white/40 bg-white/75 p-4 text-slate-900 shadow-lg backdrop-blur-md"
    >
      <div className="grid grid-cols-2 gap-2.5">
        {STATS.map((stat) => (
          <CounterItem
            key={stat.label}
            value={stat.value}
            suffix={stat.suffix}
            label={stat.label}
            start={visible}
          />
        ))}
      </div>
    </section>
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

          {/* download button */}
          <nav className="w-full flex flex-wrap justify-center items-center gap-1 sm:w-auto">
            <Link
              href={"/download"}
              className="bg-slate-900 text-white p-2 text-xs font-bold sm:text-sm"
            >
              Download HAll TICKET
            </Link>
          </nav>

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

          {/* Two Full Images */}
          <div className="flex w-full flex-col gap-4">
            <img
              src="/Images/admition.png"
              alt="Exam Banner 1"
              className="h-auto w-full rounded-2xl object-cover shadow-lg"
            />
          </div>

          {/* Trust Numbers Counter Strip */}
          <TrustStatsStrip />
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