
"use client";

import Image from "next/image";
import { useState } from "react";
import { submitStudentForm } from "@/api/formApi"
import { useRouter } from "next/navigation";
export default function StudentForm() {
    const [formData, setFormData] = useState({
        FullName: "",
        ClassName: "",
        Medium: "",
        SchoolName: "",
        Address: "",
        Phone: "",
        // Email: "",
    });
    const router = useRouter();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };


    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await submitStudentForm(formData);
            const submittedName = formData.FullName;
            const submittedClass = formData.ClassName;
            const medium= formData.Medium;
            if (response.success) {
                alert("Form submitted successfully!");
                setFormData({
                    FullName: "",
                    ClassName: "",
                    Medium: "",
                    SchoolName: "",
                    Address: "",
                    Phone: "",
                    // Email: "",
                });
                // router.push("/success");
                const query = new URLSearchParams({
                    name: submittedName,
                    class: submittedClass,
                    medium: medium,
                }).toString();
                router.push(`/success?${query}`);
            }
        } catch (error) {

            if (error.response?.status === 409) {
                alert("This phone number is already registered!");
            }
            else {
                alert(
                    error.response?.data?.message ||
                    "Something went wrong. Please try again."
                );
            }
        }
    };


    return (
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-sky-50 via-blue-50 to-purple-100 px-4 py-12">

            {/* Background Decorations */}
            <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-sky-200/60 blur-3xl"></div>

            <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-purple-200/60 blur-3xl"></div>

            <div className="absolute right-1/4 top-1/3 h-52 w-52 rounded-full bg-blue-200/40 blur-3xl"></div>

            {/* Main Form */}
            <div className="relative z-10 w-full max-w-4xl rounded-3xl border border-white/80 bg-white/65 p-6 shadow-[0_20px_60px_rgba(71,85,105,0.12)] backdrop-blur-2xl sm:p-10">

                {/* Header */}
                <div className="mb-10 text-center">

                    <div className="mx-auto  flex h-40 w-40 items-center justify-center">
                        <Image
                            src="/Images/logo.png"
                            alt="School Logo"
                            width={300}
                            height={300}
                            className="h-full w-full object-contain"
                        />
                    </div>

                    <h1 className="text-2xl font-bold tracking-tight text-slate-800 sm:text-4xl">
                        Student Registration
                    </h1>

                    <p className="mt-3 text-sm text-slate-500 sm:text-base">
                        Please provide your details to complete registration.
                    </p>

                    <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-sky-400 to-purple-400"></div>

                </div>

                {/* Form */}
                <form
                    onSubmit={handleSubmit}
                    className="grid grid-cols-1 gap-6 sm:grid-cols-2"
                >

                    {/* Student Full Name */}
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Student Full Name / વિદ્યાર્થીનું પૂરું નામ
                        </label>

                        <input
                            type="text"
                            name="FullName"
                            placeholder="Enter your full name"
                            value={formData.FullName}
                            onChange={handleChange}
                            className="w-full rounded-xl border border-slate-200 bg-white/70 px-4 py-3.5 text-slate-700 placeholder:text-slate-400 outline-none transition-all duration-300 hover:border-blue-300 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100"
                            required
                        />
                    </div>

                    {/* Class */}
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Class / ધોરણ
                        </label>

                        <select
                            name="ClassName"
                            value={formData.ClassName}
                            onChange={handleChange}
                            className="w-full rounded-xl border border-slate-200 bg-white/70 px-4 py-3.5 text-slate-700 outline-none transition-all duration-300 hover:border-blue-300 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100"
                            required
                        >
                            <option value="">Select Class</option>

                            {Array.from({ length: 6 }, (_, i) => (
                                <option key={i + 5} value={`Class ${i + 5}`}>
                                    Class {i + 5}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Medium */}
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Medium / માધ્યમ
                        </label>

                        <select
                            name="Medium"
                            value={formData.Medium}
                            onChange={handleChange}
                            className="w-full rounded-xl border border-slate-200 bg-white/70 px-4 py-3.5 text-slate-700 outline-none transition-all duration-300 hover:border-blue-300 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100"
                            required
                        >
                            <option value="">Select Medium</option>
                            <option value="English">English</option>
                            <option value="Gujarati">Gujarati</option>
                        </select>
                    </div>

                    {/* School Name */}
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Your School Name / શાળાનું નામ
                        </label>

                        <input
                            type="text"
                            name="SchoolName"
                            placeholder="Enter your school name"
                            value={formData.SchoolName}
                            onChange={handleChange}
                            className="w-full rounded-xl border border-slate-200 bg-white/70 px-4 py-3.5 text-slate-700 placeholder:text-slate-400 outline-none transition-all duration-300 hover:border-blue-300 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100"
                            required
                        />
                    </div>

                    {/* Address */}
                    <div className="sm:col-span-2">
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Address / સરનામું
                        </label>

                        <textarea
                            name="Address"
                            rows={3}
                            placeholder="Enter your complete address"
                            value={formData.Address}
                            onChange={handleChange}
                            className="w-full resize-none rounded-xl border border-slate-200 bg-white/70 px-4 py-3.5 text-slate-700 placeholder:text-slate-400 outline-none transition-all duration-300 hover:border-blue-300 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100"
                            required
                        />
                    </div>

                    {/* Phone */}
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Phone Number /  ફોન નંબર
                        </label>

                        <input
                            type="tel"
                            name="Phone"
                            placeholder="Enter 10 digit phone number"
                            value={formData.Phone}
                            onChange={(e) => {
                                const value = e.target.value;

                                if (/^\d{0,10}$/.test(value)) {
                                    handleChange(e);
                                }
                            }}
                            minLength={10}
                            maxLength={10}
                            pattern="[0-9]{10}"
                            title="Please enter exactly 10 digits"
                            className="w-full rounded-xl border border-slate-200 bg-white/70 px-4 py-3.5 text-slate-700 placeholder:text-slate-400 outline-none transition-all duration-300 hover:border-blue-300 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100"
                            required
                        />
                    </div>

                    {/* Email */}
                    {/* <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Email Address
                        </label>

                        <input
                            type="email"
                            name="Email"
                            placeholder="Enter email address"
                            value={formData.Email}
                            onChange={handleChange}
                            className="w-full rounded-xl border border-slate-200 bg-white/70 px-4 py-3.5 text-slate-700 placeholder:text-slate-400 outline-none transition-all duration-300 hover:border-blue-300 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100"
                            required
                        />
                    </div> */}

                    {/* Submit Button */}
                    <div className="pt-3 sm:col-span-2">
                        <button
                            type="submit"
                            className="w-full rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-4 font-semibold text-white shadow-lg shadow-blue-200 transition-all duration-300 hover:-translate-y-1 hover:from-blue-600 hover:to-indigo-600 hover:shadow-xl active:scale-[0.98] sm:w-auto sm:min-w-56"
                        >
                            Submit Registration →
                        </button>
                    </div>

                </form>

                {/* Footer */}
                <div className="mt-8 border-t border-slate-200 pt-6 text-center">
                    <p className="text-sm font-medium text-slate-500">
                        Together for a Brighter Future
                    </p>
                </div>

            </div>
        </main>
    );
}
