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
      <main className="min-h-screen bg-slate-50 p-6 text-sm text-slate-600">
        Loading stats...
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen bg-slate-50 p-6 text-sm font-medium text-rose-600">
        {error}
      </main>
    );
  }

  const gujaratiByClass = stats?.gujaratiByClass || {};
  const englishByClass = stats?.englishByClass || {};
  const unmatchedCount = stats?.unmatchedCount ?? 0;

  return (
    <main className="min-h-screen bg-slate-50 py-8">
      <div className="mx-auto max-w-5xl space-y-6 px-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Exam Registration Status
            </h1>
            <p className="text-sm text-slate-500">
              Medium-wise and class-wise live registration summary
            </p>
          </div>
          <span className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
            Classes 5–10
          </span>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-4">
          <div className="rounded-2xl border border-indigo-200 bg-white p-4 shadow-sm">
            <div className="font-medium text-indigo-600">Total</div>
            <div className="mt-1 text-2xl font-bold text-slate-900">
              {stats?.totalCandidates ?? 0}
            </div>
          </div>

          <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 shadow-sm">
            <div className="font-medium text-amber-700">Gujarati</div>
            <div className="mt-1 text-2xl font-bold text-amber-950">
              {stats?.totalGujarati ?? 0}
            </div>
          </div>

          <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-4 shadow-sm">
            <div className="font-medium text-sky-700">English</div>
            <div className="mt-1 text-2xl font-bold text-sky-950">
              {stats?.totalEnglish ?? 0}
            </div>
          </div>

          <div
            className={`rounded-2xl border p-4 shadow-sm ${
              unmatchedCount > 0
                ? "border-rose-200 bg-rose-50/80"
                : "border-emerald-200 bg-emerald-50/70"
            }`}
          >
            <div
              className={`font-medium ${
                unmatchedCount > 0 ? "text-rose-700" : "text-emerald-700"
              }`}
            >
              Unmatched
            </div>
            <div
              className={`mt-1 text-2xl font-bold ${
                unmatchedCount > 0 ? "text-rose-950" : "text-emerald-950"
              }`}
            >
              {unmatchedCount}
            </div>
          </div>
        </div>

        {/* Combined Total (Gujarati + English) for Class 5 to 10 */}
        <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-indigo-600" />
            <h2 className="text-base font-bold text-slate-900">
              Combined Total (Gujarati + English · Class 5 to 10)
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-6">
            {CLASSES.map((cls) => {
              const key = `class${cls}`;
              const combinedTotal =
                (gujaratiByClass[key] ?? 0) + (englishByClass[key] ?? 0);

              return (
                <div
                  key={`total-${cls}`}
                  className="rounded-xl border border-indigo-100 bg-indigo-50/50 p-3.5"
                >
                  <div className="text-xs font-medium text-indigo-700">
                    Class {cls}
                  </div>
                  <div className="mt-1 text-xl font-bold text-slate-900">
                    {combinedTotal}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Gujarati Medium */}
        <section className="space-y-3 rounded-2xl border border-amber-200/80 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
            <h2 className="text-base font-bold text-slate-900">
              Gujarati Medium (Class 5 to 10)
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-6">
            {CLASSES.map((cls) => (
              <div
                key={`guj-${cls}`}
                className="rounded-xl border border-amber-100 bg-amber-50/50 p-3.5"
              >
                <div className="text-xs font-medium text-amber-700">
                  Class {cls}
                </div>
                <div className="mt-1 text-xl font-bold text-amber-950">
                  {gujaratiByClass[`class${cls}`] ?? 0}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* English Medium */}
        <section className="space-y-3 rounded-2xl border border-sky-200/80 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-sky-500" />
            <h2 className="text-base font-bold text-slate-900">
              English Medium (Class 5 to 10)
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-6">
            {CLASSES.map((cls) => (
              <div
                key={`eng-${cls}`}
                className="rounded-xl border border-sky-100 bg-sky-50/50 p-3.5"
              >
                <div className="text-xs font-medium text-sky-700">
                  Class {cls}
                </div>
                <div className="mt-1 text-xl font-bold text-sky-950">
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