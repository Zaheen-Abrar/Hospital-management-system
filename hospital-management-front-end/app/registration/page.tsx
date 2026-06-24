"use client";

import React, { useState } from "react";
import { z } from "zod";
import axios from "axios";

// Zod Schema
const patientSchema = z.object({
  name: z.string().regex(/^[A-Za-z\s]+$/, "Name must contain only alphabets"),
  age: z.preprocess((val) => Number(val), z.number().min(0, "Age must be positive")),
  gender: z.string().min(1, "Gender is required"),
  email: z.string().email("Invalid email").regex(/^[^\s@]+@[^\s@]+\.xyz$/, "Email must end with .xyz"),
  phone: z.string().min(1, "Phone is required"),
  address: z.string().optional(),
  nidNumber: z.string().regex(/^\d{10,17}$/, "NID must be 10-17 digits"),
  password: z.string().regex(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/, 
    "Password must be 8+ chars with letters and numbers"),
  nidImage: z.any().refine((file) => file instanceof File, "NID Image is required"),
});

export default function RegistrationPage() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    email: "",
    phone: "",
    address: "",
    nidNumber: "",
    password: "",
  });
  const [file, setFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setFile(e.target.files[0]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate with Zod
    const validation = patientSchema.safeParse({ ...formData, nidImage: file });
    if (!validation.success) {
      const fieldErrors = validation.error.flatten().fieldErrors;
      const formatted: Record<string, string> = {};
      Object.entries(fieldErrors).forEach(([key, msg]) => { formatted[key] = msg![0]; });
      setErrors(formatted);
      return;
    }

    //  Multipart Form Data 
    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => data.append(key, value));
    if (file) data.append("nidImage", file);

    try {
      const response = await axios.post("http://localhost:3000/patient", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("Registration Successful!");
      console.log(response.data);
    } catch (error: any) {
      console.error(error.response?.data);
      alert(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row border border-slate-100">
        
        {/* Left Side: Brand Decor */}
        <div className="md:w-1/3 bg-blue-700 p-10 text-white flex flex-col justify-center">
          <h2 className="text-4xl font-bold mb-4">Balaka Pharmacy</h2>
          <p className="text-blue-100">Join our digital healthcare platform. Secure, fast, and reliable patient management.</p>
        </div>

        {/* Right Side: Form */}
        <div className="md:w-2/3 p-10">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Create Patient Account</h2>
          
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Name */}
            <div className="col-span-2">
              <label className="text-sm font-semibold text-slate-600">Full Name</label>
              <input name="name" onChange={handleChange} className="w-full mt-1 p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Only alphabets" />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
            </div>

            {/* Email & Phone */}
            <div>
              <label className="text-sm font-semibold text-slate-600">Email (.xyz only)</label>
              <input name="email" onChange={handleChange} className="w-full mt-1 p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>
            <div>
              <label className="text-sm font-semibold text-slate-600">Phone</label>
              <input name="phone" onChange={handleChange} className="w-full mt-1 p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
              {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
            </div>

            {/* Age & Gender */}
            <div>
              <label className="text-sm font-semibold text-slate-600">Age</label>
              <input name="age" type="number" onChange={handleChange} className="w-full mt-1 p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
              {errors.age && <p className="text-red-500 text-xs mt-1">{errors.age}</p>}
            </div>
            <div>
              <label className="text-sm font-semibold text-slate-600">Gender</label>
              <select name="gender" onChange={handleChange} className="w-full mt-1 p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                <option value="">Select</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>

            {/* NID Number */}
            <div className="col-span-2">
              <label className="text-sm font-semibold text-slate-600">NID Number (10-17 digits)</label>
              <input name="nidNumber" onChange={handleChange} className="w-full mt-1 p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
              {errors.nidNumber && <p className="text-red-500 text-xs mt-1">{errors.nidNumber}</p>}
            </div>

            {/* NID Image Upload */}
            <div className="col-span-2">
              <label className="text-sm font-semibold text-slate-600">Upload NID Image</label>
              <input type="file" onChange={handleFileChange} className="w-full mt-1 p-2 text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
              {errors.nidImage && <p className="text-red-500 text-xs mt-1">{errors.nidImage}</p>}
            </div>

            {/* Password */}
            <div className="col-span-2">
              <label className="text-sm font-semibold text-slate-600">Password (8+ chars, Alphanumeric)</label>
              <input name="password" type="password" onChange={handleChange} className="w-full mt-1 p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
            </div>

            <button type="submit" className="col-span-2 mt-4 w-full bg-blue-700 text-white py-4 rounded-xl font-bold hover:bg-blue-800 transition-all shadow-lg shadow-blue-200">
              Register Patient
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}