"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL;
const CLASSES = [6, 7, 8, 9, 10];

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
    return <main className="p-6 text-sm">Loading stats...</main>;
  }

  if (error) {
    return <main className="p-6 text-sm text-red-600">{error}</main>;
  }

  const gujaratiByClass = stats?.gujaratiByClass || {};
  const englishByClass = stats?.englishByClass || {};

  return (
    <main className="mx-auto max-w-3xl space-y-6 p-6">
      <h1 className="text-2xl font-bold">Exam Registration Status</h1>

      <div className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-3">
        <div className="rounded-xl border p-4">
          <div className="text-slate-500">Total</div>
          <div className="text-xl font-bold">{stats?.totalCandidates ?? 0}</div>
        </div>
        <div className="rounded-xl border p-4">
          <div className="text-slate-500">Gujarati</div>
          <div className="text-xl font-bold">{stats?.totalGujarati ?? 0}</div>
        </div>
        <div className="rounded-xl border p-4">
          <div className="text-slate-500">English</div>
          <div className="text-xl font-bold">{stats?.totalEnglish ?? 0}</div>
        </div>
      </div>

      <section className="space-y-3 rounded-xl border p-4">
        <h2 className="text-base font-bold">Gujarati Medium (Class 6 to 10)</h2>
        <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-5">
          {CLASSES.map((cls) => (
            <div key={`guj-${cls}`} className="rounded-lg border p-3">
              <div className="text-slate-500">Class {cls}</div>
              <div className="text-lg font-bold">
                {gujaratiByClass[`class${cls}`] ?? 0}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3 rounded-xl border p-4">
        <h2 className="text-base font-bold">English Medium (Class 6 to 10)</h2>
        <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-5">
          {CLASSES.map((cls) => (
            <div key={`eng-${cls}`} className="rounded-lg border p-3">
              <div className="text-slate-500">Class {cls}</div>
              <div className="text-lg font-bold">
                {englishByClass[`class${cls}`] ?? 0}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}