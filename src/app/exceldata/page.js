"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { downloadStatusExcel } from "@/utils/downloadStatusExcel";

const API_URL = process.env.NEXT_PUBLIC_API_URL; // e.g. http://localhost:4848/ExamApi
const CLASSES = [5, 6, 7, 8, 9, 10];

function normalizeStats(raw) {
  const payload = raw?.data ?? raw ?? {};

  const gujaratiByClass = {};
  const englishByClass = {};

  for (const cls of CLASSES) {
    const key = `class${cls}`;
    gujaratiByClass[key] =
      payload?.gujaratiByClass?.[key] ??
      payload?.gujaratiByClass?.[cls] ??
      payload?.gujarati?.[cls] ??
      0;

    englishByClass[key] =
      payload?.englishByClass?.[key] ??
      payload?.englishByClass?.[cls] ??
      payload?.english?.[cls] ??
      0;
  }

  const totalGujarati =
    payload?.totalGujarati ??
    Object.values(gujaratiByClass).reduce((a, b) => a + Number(b || 0), 0);

  const totalEnglish =
    payload?.totalEnglish ??
    Object.values(englishByClass).reduce((a, b) => a + Number(b || 0), 0);

  const totalCandidates =
    payload?.totalCandidates ?? totalGujarati + totalEnglish;

  const unmatchedCount = payload?.unmatchedCount ?? payload?.unmatched ?? 0;

  return {
    totalCandidates,
    totalGujarati,
    totalEnglish,
    unmatchedCount,
    gujaratiByClass,
    englishByClass,
  };
}

export default function StatusPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [downloadError, setDownloadError] = useState("");
  const [downloadingKey, setDownloadingKey] = useState("");

  useEffect(() => {
    let active = true;

    async function loadStats() {
      try {
        const res = await axios.get(`${API_URL}/status`);
        console.log("STATUS API RESPONSE:", res.data);
        if (!active) return;
        setStats(normalizeStats(res.data));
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

  async function handleCardClick(key, params, fallbackFilename) {
    if (downloadingKey) return;
    setDownloadError("");
    setDownloadingKey(key);

    try {
      await downloadStatusExcel({
        apiUrl: API_URL,
        params,
        fallbackFilename,
      });
    } catch (err) {
      setDownloadError(
        err?.response?.data?.message || "Excel download nahi ho paya."
      );
    } finally {
      setDownloadingKey("");
    }
  }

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
        <div className="flex items-center justify-between gap-2">
          <div>
            <h1 className="text-base font-bold tracking-tight text-slate-900 sm:text-2xl">
              Exam Registration Status
            </h1>
            <p className="hidden text-sm text-slate-500 sm:block">
              Click any card to download Excel (.xlsx)
            </p>
          </div>
          <span className="rounded-full border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-700 sm:px-3 sm:py-1 sm:text-xs">
            Classes 5–10
          </span>
        </div>

        {downloadError && (
          <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
            {downloadError}
          </div>
        )}

        {/* Summary Cards */}
        <div className="grid grid-cols-4 gap-1.5 sm:gap-4">
          <button
            type="button"
            disabled={Boolean(downloadingKey)}
            onClick={() =>
              handleCardClick("total", { type: "all" }, "all-candidates.xlsx")
            }
            className="rounded-lg border border-indigo-200 bg-white px-2 py-1.5 text-left shadow-sm transition hover:border-indigo-400 disabled:opacity-60 sm:rounded-2xl sm:p-4"
          >
            <div className="text-[10px] font-medium text-indigo-600 sm:text-sm">
              Total
            </div>
            <div className="text-base font-bold text-slate-900 sm:mt-1 sm:text-2xl">
              {stats?.totalCandidates ?? 0}
            </div>
            <div className="text-[9px] text-slate-400 sm:text-xs">
              {downloadingKey === "total" ? "Exporting..." : "Download .xlsx"}
            </div>
          </button>

          <button
            type="button"
            disabled={Boolean(downloadingKey)}
            onClick={() =>
              handleCardClick(
                "gujarati",
                { type: "medium", medium: "gujarati" },
                "gujarati-medium-candidates.xlsx"
              )
            }
            className="rounded-lg border border-amber-200 bg-amber-50/70 px-2 py-1.5 text-left shadow-sm transition hover:border-amber-400 disabled:opacity-60 sm:rounded-2xl sm:p-4"
          >
            <div className="text-[10px] font-medium text-amber-700 sm:text-sm">
              Gujarati
            </div>
            <div className="text-base font-bold text-amber-950 sm:mt-1 sm:text-2xl">
              {stats?.totalGujarati ?? 0}
            </div>
            <div className="text-[9px] text-amber-700/70 sm:text-xs">
              {downloadingKey === "gujarati" ? "Exporting..." : "Download .xlsx"}
            </div>
          </button>

          <button
            type="button"
            disabled={Boolean(downloadingKey)}
            onClick={() =>
              handleCardClick(
                "english",
                { type: "medium", medium: "english" },
                "english-medium-candidates.xlsx"
              )
            }
            className="rounded-lg border border-sky-200 bg-sky-50/70 px-2 py-1.5 text-left shadow-sm transition hover:border-sky-400 disabled:opacity-60 sm:rounded-2xl sm:p-4"
          >
            <div className="text-[10px] font-medium text-sky-700 sm:text-sm">
              English
            </div>
            <div className="text-base font-bold text-sky-950 sm:mt-1 sm:text-2xl">
              {stats?.totalEnglish ?? 0}
            </div>
            <div className="text-[9px] text-sky-700/70 sm:text-xs">
              {downloadingKey === "english" ? "Exporting..." : "Download .xlsx"}
            </div>
          </button>

          <button
            type="button"
            disabled={Boolean(downloadingKey)}
            onClick={() =>
              handleCardClick(
                "unmatched",
                { type: "unmatched" },
                "unmatched-candidates.xlsx"
              )
            }
            className={`rounded-lg border px-2 py-1.5 text-left shadow-sm transition disabled:opacity-60 sm:rounded-2xl sm:p-4 ${
              unmatchedCount > 0
                ? "border-rose-200 bg-rose-50/80 hover:border-rose-400"
                : "border-emerald-200 bg-emerald-50/70 hover:border-emerald-400"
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
              className={`text-base font-bold sm:mt-1 sm:text-2xl ${
                unmatchedCount > 0 ? "text-rose-950" : "text-emerald-950"
              }`}
            >
              {unmatchedCount}
            </div>
            <div className="text-[9px] text-slate-500 sm:text-xs">
              {downloadingKey === "unmatched" ? "Exporting..." : "Download .xlsx"}
            </div>
          </button>
        </div>

        {/* Combined Total */}
        <section className="space-y-1.5 rounded-xl border border-slate-200 bg-white p-2.5 shadow-sm sm:space-y-3 sm:rounded-2xl sm:p-5">
          <h2 className="text-xs font-bold text-slate-900 sm:text-base">
            Combined Total (Gujarati + English · Class 5 to 10)
          </h2>
          <div className="grid grid-cols-6 gap-1 sm:gap-3">
            {CLASSES.map((cls) => {
              const key = `class${cls}`;
              const combinedTotal =
                (gujaratiByClass[key] ?? 0) + (englishByClass[key] ?? 0);
              const dlKey = `combined-${cls}`;

              return (
                <button
                  key={dlKey}
                  type="button"
                  disabled={Boolean(downloadingKey)}
                  onClick={() =>
                    handleCardClick(
                      dlKey,
                      { type: "class", medium: "all", class: cls },
                      `class-${cls}-combined.xlsx`
                    )
                  }
                  className="rounded-md border border-indigo-100 bg-indigo-50/50 px-1 py-1.5 text-center transition hover:border-indigo-400 disabled:opacity-60 sm:rounded-xl sm:p-3.5 sm:text-left"
                >
                  <div className="text-[9px] font-medium text-indigo-700 sm:text-xs">
                    Class {cls}
                  </div>
                  <div className="text-sm font-bold text-slate-900 sm:mt-1 sm:text-xl">
                    {downloadingKey === dlKey ? "..." : combinedTotal}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Gujarati Medium */}
        <section className="space-y-1.5 rounded-xl border border-amber-200/80 bg-white p-2.5 shadow-sm sm:space-y-3 sm:rounded-2xl sm:p-5">
          <h2 className="text-xs font-bold text-slate-900 sm:text-base">
            Gujarati Medium (Class 5 to 10)
          </h2>
          <div className="grid grid-cols-6 gap-1 sm:gap-3">
            {CLASSES.map((cls) => {
              const count = gujaratiByClass[`class${cls}`] ?? 0;
              const dlKey = `guj-${cls}`;

              return (
                <button
                  key={dlKey}
                  type="button"
                  disabled={Boolean(downloadingKey)}
                  onClick={() =>
                    handleCardClick(
                      dlKey,
                      { type: "class", medium: "gujarati", class: cls },
                      `class-${cls}-gujarati.xlsx`
                    )
                  }
                  className="rounded-md border border-amber-100 bg-amber-50/50 px-1 py-1.5 text-center transition hover:border-amber-400 disabled:opacity-60 sm:rounded-xl sm:p-3.5 sm:text-left"
                >
                  <div className="text-[9px] font-medium text-amber-700 sm:text-xs">
                    Class {cls}
                  </div>
                  <div className="text-sm font-bold text-amber-950 sm:mt-1 sm:text-xl">
                    {downloadingKey === dlKey ? "..." : count}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* English Medium */}
        <section className="space-y-1.5 rounded-xl border border-sky-200/80 bg-white p-2.5 shadow-sm sm:space-y-3 sm:rounded-2xl sm:p-5">
          <h2 className="text-xs font-bold text-slate-900 sm:text-base">
            English Medium (Class 5 to 10)
          </h2>
          <div className="grid grid-cols-6 gap-1 sm:gap-3">
            {CLASSES.map((cls) => {
              const count = englishByClass[`class${cls}`] ?? 0;
              const dlKey = `eng-${cls}`;

              return (
                <button
                  key={dlKey}
                  type="button"
                  disabled={Boolean(downloadingKey)}
                  onClick={() =>
                    handleCardClick(
                      dlKey,
                      { type: "class", medium: "english", class: cls },
                      `class-${cls}-english.xlsx`
                    )
                  }
                  className="rounded-md border border-sky-100 bg-sky-50/50 px-1 py-1.5 text-center transition hover:border-sky-400 disabled:opacity-60 sm:rounded-xl sm:p-3.5 sm:text-left"
                >
                  <div className="text-[9px] font-medium text-sky-700 sm:text-xs">
                    Class {cls}
                  </div>
                  <div className="text-sm font-bold text-sky-950 sm:mt-1 sm:text-xl">
                    {downloadingKey === dlKey ? "..." : count}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}