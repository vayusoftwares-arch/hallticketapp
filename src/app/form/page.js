
"use client";

import { useState } from "react";

export default function StudentForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    className: "",
    medium: "",
    schoolName: "",
    address: "",
    phone: "",
    email: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("Form submitted successfully!");
  };

  const inputStyle =
    "w-full rounded-xl border border-slate-200 bg-white/70 px-4 py-3.5 text-slate-700 placeholder:text-slate-400 outline-none transition-all duration-300 hover:border-blue-300 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100";

  const labelStyle =
    "mb-2 block text-sm font-semibold text-slate-700";

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-sky-50 via-blue-50 to-purple-100 px-4 py-12">

      {/* Background Decorations */}
      <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-sky-200/60 blur-3xl" />

      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-purple-200/60 blur-3xl" />

      <div className="absolute right-1/4 top-1/3 h-52 w-52 rounded-full bg-blue-200/40 blur-3xl" />

      {/* Main Form */}
      <div className="relative z-10 w-full max-w-4xl rounded-3xl border border-white/80 bg-white/65 p-6 shadow-[0_20px_60px_rgba(71,85,105,0.12)] backdrop-blur-2xl sm:p-10">

        {/* Header */}
        <div className="mb-10 text-center">

          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600 text-3xl text-white shadow-lg shadow-blue-200">
            🎓
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-800 sm:text-4xl">
            Student Registration
          </h1>

          <p className="mt-3 text-sm text-slate-500 sm:text-base">
            Please provide your details to complete registration.
          </p>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-sky-400 to-purple-400" />

        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2"
        >

          {/* Full Name */}
          <div>
            <label className={labelStyle}>
              Student Full Name
            </label>

            <input
              type="text"
              name="fullName"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={handleChange}
              className={inputStyle}
              required
            />
          </div>

          {/* Class */}
          <div>
            <label className={labelStyle}>
              Class
            </label>

            <select
              name="className"
              value={formData.className}
              onChange={handleChange}
              className={inputStyle}
              required
            >
              <option value="">Select Class</option>

              {Array.from({ length: 5 }, (_, i) => (
                <option key={i + 5} value={`Class ${i + 5}`}>
                  Class {i + 5}
                </option>
              ))}
            </select>
          </div>

          {/* Medium */}
          <div>
            <label className={labelStyle}>
              Medium
            </label>

            <select
              name="medium"
              value={formData.medium}
              onChange={handleChange}
              className={inputStyle}
              required
            >
              <option value="">Select Medium</option>
              <option value="English">English</option>
              <option value="Gujarati">Gujarati</option>
            </select>
          </div>

          {/* School Name */}
          <div>
            <label className={labelStyle}>
              Your School Name
            </label>

            <input
              type="text"
              name="schoolName"
              placeholder="Enter your school name"
              value={formData.schoolName}
              onChange={handleChange}
              className={inputStyle}
              required
            />
          </div>

          {/* Address */}
          <div className="sm:col-span-2">
            <label className={labelStyle}>
              Address
            </label>

            <textarea
              name="address"
              rows={3}
              placeholder="Enter your complete address"
              value={formData.address}
              onChange={handleChange}
              className={`${inputStyle} resize-none`}
              required
            />
          </div>

          {/* Phone */}
          <div>
            <label className={labelStyle}>
              Phone Number
            </label>

            <input
              type="tel"
              name="phone"
              placeholder="Enter phone number"
              value={formData.phone}
              onChange={handleChange}
              className={inputStyle}
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className={labelStyle}>
              Email Address
            </label>

            <input
              type="email"
              name="email"
              placeholder="Enter email address"
              value={formData.email}
              onChange={handleChange}
              className={inputStyle}
              required
            />
          </div>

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
