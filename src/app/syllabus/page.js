"use client";

import React, { useState } from "react";
import { SyllabusByMobile } from "@/api/formApi.js";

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

function getSyllabusPdf(className, mediumName) {
  const normalizedClass = String(className || "").trim();
  const normalizedMedium = String(mediumName || "").trim().toLowerCase();

  const classMap = SYLLABUS_MAP[normalizedClass];
  if (!classMap) return null;

  if (normalizedMedium.includes("guj")) return classMap.gujarati;
  if (normalizedMedium.includes("eng")) return classMap.english;

  return classMap[normalizedMedium] || null;
}

const SyllabusPage = () => {
  const [phone, setPhone] = useState("");
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLookup = async (e) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\D/g, "").slice(0, 10);

    if (cleanedPhone.length !== 10) {
      setError("Please enter a valid 10-digit mobile number.");
      setStudent(null);
      return;
    }

    setLoading(true);
    setError("");
    setStudent(null);

    try {
      const data = await SyllabusByMobile(cleanedPhone);
      const studentData = data?.data || data?.student || data;

      if (!data?.success || !studentData?.ClassName) {
        setError(data?.message || "Is mobile number se koi student nahi mila.");
        return;
      }

      setStudent(studentData);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          "Server se data fetch nahi ho paya. Thodi der baad try karo."
      );
    } finally {
      setLoading(false);
    }
  };

  const studentName = student?.FullName || "Student";
  const studentClass = student?.ClassName || "-";
  const studentMedium = student?.Medium || "-";
  const syllabusUrl = student
    ? getSyllabusPdf(studentClass, studentMedium)
    : null;

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-[url('/Images/mbg.png')] bg-cover bg-center bg-no-repeat md:bg-[url('/Images/dbg.png')]">
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-start px-4 pt-8 pb-12 sm:pt-12">
        <div className="flex w-full max-w-md flex-col gap-6">
          {/* Top Lookup Card */}
          <div className="w-full rounded-3xl border border-white/50 bg-white/75 p-6 text-slate-800 shadow-2xl backdrop-blur-md sm:p-8">
            <h1 className="text-center text-2xl font-bold text-slate-900">
              Download Syllabus
            </h1>
            <p className="mt-1 text-center text-sm text-slate-600">
              Please Enter Your Registered Mobile Number
            </p>

            <form onSubmit={handleLookup} className="mt-5 flex gap-2">
              <input
                type="tel"
                inputMode="numeric"
                maxLength={10}
                value={phone}
                onChange={(e) =>
                  setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                }
                placeholder="10-digit mobile number"
                className="flex-1 rounded-xl border border-slate-900/15 bg-white/90 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-slate-900"
              />
              <button
                type="submit"
                disabled={loading}
                className="cursor-pointer rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Checking..." : "Find"}
              </button>
            </form>

            {error && (
              <p className="mt-3 text-center text-sm font-medium text-red-600">
                {error}
              </p>
            )}

            {student && (
              <div className="mt-6 space-y-3 text-sm">
                <div className="flex items-center justify-between border-b border-slate-900/10 pb-2">
                  <span className="font-medium text-slate-600">Name</span>
                  <span className="font-semibold text-slate-900">
                    {studentName}
                  </span>
                </div>

                <div className="flex items-center justify-between border-b border-slate-900/10 pb-2">
                  <span className="font-medium text-slate-600">Class</span>
                  <span className="font-semibold text-slate-900">
                    {studentClass}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-medium text-slate-600">Medium</span>
                  <span className="font-semibold text-slate-900">
                    {studentMedium}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Class + Medium Syllabus Download Section */}
          {student && (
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
                  Is class aur medium ke liye syllabus PDF available nahi hai.
                </p>
              )}
            </div>
          )}

          {/* Exam Center Google Map — aligned inside max-w-md stack */}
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
        </div>
      </div>
    </main>
  );
};

export default SyllabusPage;