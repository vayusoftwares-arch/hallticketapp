"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";

const SuccessContent = () => {
  const searchParams = useSearchParams();
  const studentName = searchParams.get("name") || "Student";
  const studentClass = searchParams.get("class") || "-";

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
              Welcome, <span className="font-semibold text-slate-900">{studentName}</span>!
            </p>

            <div className="mt-6 space-y-3 text-sm">
              <div className="flex items-center justify-between border-b border-slate-900/10 pb-2">
                <span className="font-medium text-slate-600">Name</span>
                <span className="font-semibold text-slate-900">{studentName}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="font-medium text-slate-600">Class</span>
                <span className="font-semibold text-slate-900">{studentClass}</span>
              </div>
            </div>
          </div>

          {/* Niche ka extra content yahan daalo */}
          <div className="w-full rounded-2xl border border-white/40 bg-white/70 p-5 text-sm text-slate-800 shadow-lg backdrop-blur-md">
            Yahan buttons, instructions ya download section add karo.
          </div>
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