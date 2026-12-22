
"use client";

import Image from "next/image";
import { useState } from "react";
import axios from "axios";

const DownloadHallTicket=()=>{

    const [phone, setPhone] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleDownload = async (e) => {
        e.preventDefault();
        setError("");

        if (phone.length !== 10) {
            setError("Please enter a valid 10 digit mobile number");
            return;
        }

        try {
            setLoading(true);

            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_API_URL}/download-hallticket`,
                { phone },
                { responseType: "blob" }
            );

            const fileURL = window.URL.createObjectURL(
                new Blob([response.data], {
                    type: "application/pdf"
                })
            );

            const link = document.createElement("a");
            link.href = fileURL;
            link.download = "HallTicket.pdf";

            document.body.appendChild(link);
            link.click();
            link.remove();

            window.URL.revokeObjectURL(fileURL);

        } catch (error) {
            setError(
                "Student not found or Hall Ticket is not available."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-sky-50 via-blue-50 to-purple-100 px-4 py-12">

            {/* Background Decoration */}
            <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-sky-200/60 blur-3xl" />

            <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-purple-200/60 blur-3xl" />

            {/* Main Card */}
            <div className="relative z-10 w-full max-w-lg rounded-3xl border border-white/80 bg-white/70 p-7 shadow-[0_20px_60px_rgba(71,85,105,0.12)] backdrop-blur-2xl sm:p-10">

                {/* Logo */}
                <div className="mb-6 flex justify-center">
                    <div className="h-32 w-32">
                        <Image
                            src="/Images/logo.png"
                            alt="School Logo"
                            width={200}
                            height={200}
                            className="h-full w-full object-contain"
                        />
                    </div>
                </div>

                {/* Heading */}
                <div className="mb-9 text-center">

                    <h1 className="text-3xl font-bold text-slate-800">
                        Download Hall Ticket
                    </h1>

                    <p className="mt-3 text-sm leading-6 text-slate-500">
                        Enter your registered mobile number to download your examination hall ticket.
                    </p>

                    <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-sky-400 to-purple-400" />

                </div>

                {/* Form */}
                <form onSubmit={handleDownload}>

                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Registered Mobile Number
                    </label>

                    <div className="relative">

                        <span className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-slate-500">
                            +91
                        </span>

                        <input
                            type="tel"
                            value={phone}
                            onChange={(e) => {
                                const value = e.target.value;

                                if (/^\d{0,10}$/.test(value)) {
                                    setPhone(value);
                                    setError("");
                                }
                            }}
                            placeholder="Enter 10 digit number"
                            className="w-full rounded-xl border border-slate-200 bg-white/80 py-4 pl-16 pr-4 text-slate-700 outline-none transition-all focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
                            required
                        />

                    </div>

                    {/* Error Message */}
                    {error && (
                        <p className="mt-3 text-sm font-medium text-red-500">
                            {error}
                        </p>
                    )}

                    {/* Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-4 font-semibold text-white shadow-lg shadow-blue-200 transition-all hover:-translate-y-1 hover:from-blue-600 hover:to-indigo-600 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading ? (
                            "Please wait..."
                        ) : (
                            <>
                                Download Hall Ticket
                                <span>↓</span>
                            </>
                        )}
                    </button>

                </form>

                {/* Footer */}
                <div className="mt-8 border-t border-slate-200 pt-6 text-center">

                    <p className="text-sm font-medium text-slate-500">
                        P.P. SAVANI VIDHYAMANDIR
                    </p>

                    <p className="mt-2 text-xs text-slate-400">
                        Together for a Brighter Future
                    </p>

                </div>

            </div>
        </main>
    );
}
export default DownloadHallTicket
