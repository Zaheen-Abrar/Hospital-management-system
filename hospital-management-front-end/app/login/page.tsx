"use client";

import React, { useState } from "react";
import { z } from "zod";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";

// Zod Schema for Login
const loginSchema = z.object({
  email: z
    .string()
    .email("Invalid email format")
    .regex(/^[^\s@]+@[^\s@]+\.xyz$/, "Email must end with .xyz"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Validate with Zod
    const result = loginSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      const formatted: Record<string, string> = {};
      Object.entries(fieldErrors).forEach(([key, msg]) => { formatted[key] = msg![0]; });
      setErrors(formatted);
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post("http://localhost:3000/patient/signIn", formData);
      
      if (response.data) {
        alert("Login Successful!");
        localStorage.setItem("access_token", response.data.access_token);
        localStorage.setItem("patientId", response.data.id);
        
        router.push("/dashboard"); 
      }
    } catch (error: any) {
      const message = error.response?.data?.message || "Invalid credentials";
      alert(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row border border-slate-100">
        
        {/* left Visual Section */}
        <div className="md:w-1/2 bg-blue-700 p-12 text-white flex flex-col justify-center items-center text-center">
          <div className="mb-8 p-4 bg-blue-600 rounded-full">
             {/* Balaka Pharmacy Logo */}
             <div className="w-16 h-16 border-4 border-white rounded-lg flex items-center justify-center font-bold text-2xl">BP</div>
          </div>
          <h2 className="text-3xl font-bold mb-4">Welcome Back!</h2>
          <p className="text-blue-100 max-w-xs">
            Access your medical records and manage appointments with Balaka Pharmacy.
          </p>
          
          {/*  Image Container  */}
          <div className="mt-12 w-full h-48 bg-blue-800/50 rounded-2xl border border-blue-500/30 overflow-hidden relative">
             <img 
               src="/images/medical-team.png" 
               alt="Balaka Care Medical Team" 
               className="absolute inset-0 w-full h-full object-cover object-center"
             />
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="md:w-1/2 p-12">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-bold text-slate-800">Login</h1>
            <p className="text-slate-500 mt-2">Enter your credentials to continue</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div>
              <label className="block text-sm font-semibold text-slate-700">Email Address</label>
              <input
                name="email"
                type="email"
                onChange={handleChange}
                className={`w-full mt-1 p-3 border ${errors.email ? 'border-red-500' : 'border-slate-200'} rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all`}
                placeholder="zaheen@email.xyz"
              />
              {errors.email && <p className="text-red-500 text-xs mt-1 font-medium">{errors.email}</p>}
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm font-semibold text-slate-700">Password</label>
              <input
                name="password"
                type="password"
                onChange={handleChange}
                className={`w-full mt-1 p-3 border ${errors.password ? 'border-red-500' : 'border-slate-200'} rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all`}
                placeholder="••••••••"
              />
              {errors.password && <p className="text-red-500 text-xs mt-1 font-medium">{errors.password}</p>}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-700 text-white py-4 rounded-xl font-bold hover:bg-blue-800 transition-all shadow-lg shadow-blue-200 active:scale-95 disabled:opacity-50"
            >
              {loading ? "Verifying..." : "Login"}
            </button>
          </form>

          {/* Footer: Register Option */}
          <div className="mt-10 text-center">
            <p className="text-slate-600 text-sm">
              Don't have an account?{" "}
              <Link href="/registration" className="text-blue-700 font-bold hover:underline">
                Register here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}