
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
    "w-full rounded-xl border border-white/40 bg-white/50 px-4 py-3.5 text-slate-800 placeholder:text-slate-500 outline-none transition duration-300 focus:border-blue-500 focus:bg-white/80 focus:ring-4 focus:ring-blue-500/10";

  const labelStyle = "mb-2 block text-sm font-semibold text-slate-800";

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-blue-950 via-black to-slate-900 px-4 py-12 flex items-center justify-center">

      {/* Background Decorations */}
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-blue-500/40 blur-3xl" />
      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-purple-500/40 blur-3xl" />

      {/* Form Container */}
      <div className="relative z-10 w-full max-w-4xl rounded-3xl border border-white/30 bg-white/15 p-6 shadow-2xl backdrop-blur-2xl sm:p-10">

        {/* Heading */}
        <div className="mb-10 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/40 bg-gradient-to-br from-blue-500 to-purple-600 text-3xl shadow-xl">
            🎓
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Student Information Form
          </h1>

          <p className="mt-3 text-sm text-blue-100 sm:text-base">
            Please fill in the details below.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 sm:grid-cols-2">

          {/* Full Name */}
          <div>
            <label className={labelStyle}>Student Full Name</label>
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
            <label className={labelStyle}>Class</label>
            <select
              name="className"
              value={formData.className}
              onChange={handleChange}
              className={inputStyle}
              required
            >
              <option value="">Select Class</option>
              {Array.from({ length: 5 }, (_, i) => (
                <option key={i + 1} value={`Class ${i + 5}`}>
                  Class {i + 5}
                </option>
              ))}
            </select>
          </div>

          {/* Medium */}
          <div>
            <label className={labelStyle}>Medium</label>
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
            <label className={labelStyle}>Your School Name</label>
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
            <label className={labelStyle}>Address</label>
            <textarea
              name="address"
              rows={3}
              placeholder="Enter your full address"
              value={formData.address}
              onChange={handleChange}
              className={`${inputStyle} resize-none`}
              required
            />
          </div>

          {/* Phone */}
          <div>
            <label className={labelStyle}>Phone Number</label>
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
            <label className={labelStyle}>Email Address</label>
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
          <div className="sm:col-span-2 pt-3">
            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-4 font-bold text-white shadow-lg shadow-blue-900/30 transition duration-300 hover:-translate-y-1 hover:shadow-xl active:scale-[0.98] sm:w-auto sm:min-w-52"
            >
              Submit Form →
            </button>
          </div>

        </form>

        <p className="mt-8 text-center text-xs text-blue-100/80">
          Together for a Brighter Future
        </p>

      </div>
    </main>
  );
}
