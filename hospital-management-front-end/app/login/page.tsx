"use client";

import React, { useState } from "react";
import { z } from "zod";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import FormField from "../../components/ui/FormField";
import Button from "../../components/ui/Button";
import InlineBanner from "../../components/ui/InlineBanner";
import { useToast } from "../../components/ui/Toast";

// Zod Schema for Login
const loginSchema = z.object({
  email: z
    .string()
    .email("Enter a valid email address.")
    .regex(/^[^\s@]+@[^\s@]+\.xyz$/, "Email must end with .xyz"),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

export default function LoginPage() {
  const router = useRouter();
  const toast = useToast();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateField = (name: "email" | "password", value: string) => {
    const res = loginSchema.shape[name].safeParse(value);
    return res.success ? undefined : res.error.issues[0].message;
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name !== "email" && name !== "password") return;
    const error = validateField(name, value);
    setErrors((prev) => {
      const next = { ...prev };
      if (error) next[name] = error;
      else delete next[name];
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    setLoading(true);

    // Validate with Zod
    const result = loginSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      const formatted: Record<string, string> = {};
      Object.entries(fieldErrors).forEach(([key, msg]) => {
        formatted[key] = msg![0];
      });
      setErrors(formatted);
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:3000/patient/signIn",
        formData,
      );

      if (response.data) {
        localStorage.setItem("access_token", response.data.access_token);
        localStorage.setItem("patientId", response.data.id);
        toast("Signed in. Welcome back.");
        router.push("/dashboard");
      }
    } catch (error) {
      const message = axios.isAxiosError(error)
        ? (error.response?.data as { message?: string } | undefined)?.message ||
          "Wrong email or password."
        : "Wrong email or password.";
      setSubmitError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-page p-4 md:p-6">
      <div className="flex w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-border bg-surface shadow-2 md:flex-row">
        {/* Left Visual Section */}
        <div className="flex flex-col items-center justify-center bg-primary p-8 text-center text-primary-fg md:w-1/2 md:p-12">
          <div className="mb-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-md border-2 border-primary-fg/40 text-h2 font-bold">
              BP
            </div>
          </div>
          <h2 className="text-h2 font-bold">Welcome back</h2>
          <p className="mt-2 max-w-xs text-small text-primary-fg/70">
            Access your medical records and manage appointments with Balaka Pharmacy.
          </p>

          <div className="relative mt-8 h-48 w-full overflow-hidden rounded-md border border-primary-fg/30">
            <img
              src="/images/medical-team.png"
              alt="Balaka Care medical team"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="p-8 md:w-1/2 md:p-12">
          <div className="mb-8 text-center md:text-left">
            <h1 className="text-h2 font-bold text-t1">Login</h1>
            <p className="mt-1 text-small text-t2">Enter your details to continue</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {submitError && (
              <InlineBanner kind="danger" message={submitError} />
            )}

            {/* Email Field */}
            <FormField
              id="email"
              label="Email address"
              name="email"
              type="email"
              placeholder="zaheen@email.xyz"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.email}
              autoComplete="email"
            />

            {/* Password Field */}
            <FormField
              id="password"
              label="Password"
              name="password"
              type="password"
              placeholder="Your password"
              value={formData.password}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.password}
              autoComplete="current-password"
            />

            <Button type="submit" variant="primary" fullWidth disabled={loading}>
              {loading ? "Verifying..." : "Login"}
            </Button>
          </form>

          {/* Footer: Register Option */}
          <div className="mt-8 text-center">
            <p className="text-small text-t2">
              Don&#8217;t have an account?{" "}
              <Link href="/registration" className="font-bold text-primary hover:underline">
                Register here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}