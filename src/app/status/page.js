"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL;
const CLASSES = [5, 6, 7, 8, 9, 10];

export default function StatusPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadStats() {
      try {
        const res = await axios.get(`${API_URL}/status`);
        if (!active) return;
        setStats(res.data?.data || null);
      } catch (err) {
        if (!active) return;
        setError(err?.response?.data?.message || "Stats load nahi ho paye.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadStats();
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-50 p-3 text-xs text-slate-600 sm:p-6 sm:text-sm">
        Loading stats...
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen bg-slate-50 p-3 text-xs font-medium text-rose-600 sm:p-6 sm:text-sm">
        {error}
      </main>
    );
  }

  const gujaratiByClass = stats?.gujaratiByClass || {};
  const englishByClass = stats?.englishByClass || {};
  const unmatchedCount = stats?.unmatchedCount ?? 0;

  return (
    <main className="min-h-screen bg-slate-50 py-2.5 sm:py-8">
      <div className="mx-auto max-w-5xl space-y-2.5 px-2.5 sm:space-y-6 sm:px-6">
        {/* Header */}
        <div className="flex items-center justify-between gap-2">
          <div>
            <h1 className="text-base font-bold tracking-tight text-slate-900 sm:text-2xl">
              Exam Registration Status
            </h1>
            <p className="hidden text-sm text-slate-500 sm:block">
              Medium-wise and class-wise live registration summary
            </p>
          </div>
          <span className="rounded-full border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-700 sm:px-3 sm:py-1 sm:text-xs">
            Classes 5–10
          </span>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-4 sm:gap-4">
          <div className="rounded-lg border border-indigo-200 bg-white px-2 py-1.5 shadow-sm sm:rounded-2xl sm:p-4">
            <div className="text-[10px] font-medium text-indigo-600 sm:text-sm">
              Total
            </div>
            <div className="text-base font-bold leading-tight text-slate-900 sm:mt-1 sm:text-2xl">
              {stats?.totalCandidates ?? 0}
            </div>
          </div>

          <div className="rounded-lg border border-amber-200 bg-amber-50/70 px-2 py-1.5 shadow-sm sm:rounded-2xl sm:p-4">
            <div className="text-[10px] font-medium text-amber-700 sm:text-sm">
              Gujarati
            </div>
            <div className="text-base font-bold leading-tight text-amber-950 sm:mt-1 sm:text-2xl">
              {stats?.totalGujarati ?? 0}
            </div>
          </div>

          <div className="rounded-lg border border-sky-200 bg-sky-50/70 px-2 py-1.5 shadow-sm sm:rounded-2xl sm:p-4">
            <div className="text-[10px] font-medium text-sky-700 sm:text-sm">
              English
            </div>
            <div className="text-base font-bold leading-tight text-sky-950 sm:mt-1 sm:text-2xl">
              {stats?.totalEnglish ?? 0}
            </div>
          </div>

          <div
            className={`rounded-lg border px-2 py-1.5 shadow-sm sm:rounded-2xl sm:p-4 ${
              unmatchedCount > 0
                ? "border-rose-200 bg-rose-50/80"
                : "border-emerald-200 bg-emerald-50/70"
            }`}
          >
            <div
              className={`text-[10px] font-medium sm:text-sm ${
                unmatchedCount > 0 ? "text-rose-700" : "text-emerald-700"
              }`}
            >
              Unmatched
            </div>
            <div
              className={`text-base font-bold leading-tight sm:mt-1 sm:text-2xl ${
                unmatchedCount > 0 ? "text-rose-950" : "text-emerald-950"
              }`}
            >
              {unmatchedCount}
            </div>
          </div>
        </div>

        {/* Combined Total (Gujarati + English) for Class 5 to 10 */}
        <section className="space-y-1.5 rounded-xl border border-slate-200 bg-white p-2.5 shadow-sm sm:space-y-3 sm:rounded-2xl sm:p-5">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="h-2 w-2 rounded-full bg-indigo-600 sm:h-2.5 sm:w-2.5" />
            <h2 className="text-xs font-bold text-slate-900 sm:text-base">
              Combined Total (Gujarati + English · Class 5 to 10)
            </h2>
          </div>
          <div className="grid grid-cols-6 gap-1 sm:gap-3">
            {CLASSES.map((cls) => {
              const key = `class${cls}`;
              const combinedTotal =
                (gujaratiByClass[key] ?? 0) + (englishByClass[key] ?? 0);

              return (
                <div
                  key={`total-${cls}`}
                  className="rounded-md border border-indigo-100 bg-indigo-50/50 px-1 py-1.5 text-center sm:rounded-xl sm:p-3.5 sm:text-left"
                >
                  <div className="text-[9px] font-medium text-indigo-700 sm:text-xs">
                    <span className="sm:hidden">C{cls}</span>
                    <span className="hidden sm:inline">Class {cls}</span>
                  </div>
                  <div className="text-sm font-bold leading-tight text-slate-900 sm:mt-1 sm:text-xl">
                    {combinedTotal}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Gujarati Medium */}
        <section className="space-y-1.5 rounded-xl border border-amber-200/80 bg-white p-2.5 shadow-sm sm:space-y-3 sm:rounded-2xl sm:p-5">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="h-2 w-2 rounded-full bg-amber-500 sm:h-2.5 sm:w-2.5" />
            <h2 className="text-xs font-bold text-slate-900 sm:text-base">
              Gujarati Medium (Class 5 to 10)
            </h2>
          </div>
          <div className="grid grid-cols-6 gap-1 sm:gap-3">
            {CLASSES.map((cls) => (
              <div
                key={`guj-${cls}`}
                className="rounded-md border border-amber-100 bg-amber-50/50 px-1 py-1.5 text-center sm:rounded-xl sm:p-3.5 sm:text-left"
              >
                <div className="text-[9px] font-medium text-amber-700 sm:text-xs">
                  <span className="sm:hidden">C{cls}</span>
                  <span className="hidden sm:inline">Class {cls}</span>
                </div>
                <div className="text-sm font-bold leading-tight text-amber-950 sm:mt-1 sm:text-xl">
                  {gujaratiByClass[`class${cls}`] ?? 0}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* English Medium */}
        <section className="space-y-1.5 rounded-xl border border-sky-200/80 bg-white p-2.5 shadow-sm sm:space-y-3 sm:rounded-2xl sm:p-5">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="h-2 w-2 rounded-full bg-sky-500 sm:h-2.5 sm:w-2.5" />
            <h2 className="text-xs font-bold text-slate-900 sm:text-base">
              English Medium (Class 5 to 10)
            </h2>
          </div>
          <div className="grid grid-cols-6 gap-1 sm:gap-3">
            {CLASSES.map((cls) => (
              <div
                key={`eng-${cls}`}
                className="rounded-md border border-sky-100 bg-sky-50/50 px-1 py-1.5 text-center sm:rounded-xl sm:p-3.5 sm:text-left"
              >
                <div className="text-[9px] font-medium text-sky-700 sm:text-xs">
                  <span className="sm:hidden">C{cls}</span>
                  <span className="hidden sm:inline">Class {cls}</span>
                </div>
                <div className="text-sm font-bold leading-tight text-sky-950 sm:mt-1 sm:text-xl">
                  {englishByClass[`class${cls}`] ?? 0}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}