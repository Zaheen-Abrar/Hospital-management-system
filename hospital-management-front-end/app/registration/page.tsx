"use client";

import React, { useState } from "react";
import { z } from "zod";
import axios from "axios";
import FormField from "../../components/ui/FormField";
import Button from "../../components/ui/Button";
import InlineBanner from "../../components/ui/InlineBanner";
import { useToast } from "../../components/ui/Toast";

// Zod Schema
const patientSchema = z.object({
  name: z.string().regex(/^[A-Za-z\s]+$/, "Name must contain only letters."),
  age: z.preprocess((val) => Number(val), z.number().min(0, "Age must be positive.")),
  gender: z.string().min(1, "Select a gender."),
  email: z
    .string()
    .email("Enter a valid email address.")
    .regex(/^[^\s@]+@[^\s@]+\.xyz$/, "Email must end with .xyz"),
  phone: z.string().min(1, "Enter a phone number."),
  address: z.string().optional(),
  nidNumber: z.string().regex(/^\d{10,17}$/, "NID must be 10-17 digits."),
  password: z.string().regex(
    /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/,
    "Password must be 8+ characters with letters and numbers.",
  ),
  nidImage: z.any().refine((file) => file instanceof File, "Upload your NID image."),
});

const inputBase =
  "w-full h-12 px-3 rounded-sm bg-surface border border-border text-t1 text-body placeholder:text-t3 outline-none transition-colors focus:border-primary";

export default function RegistrationPage() {
  const toast = useToast();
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
  const [submitError, setSubmitError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = e.target.files ? e.target.files[0] : null;
    setFile(next);
    setErrors((prev) => {
      const copy = { ...prev };
      if (!next) copy.nidImage = "Upload your NID image.";
      else delete copy.nidImage;
      return copy;
    });
  };

  const validateField = (name: string, value: string) => {
    if (name === "gender") {
      return value ? undefined : "Select a gender.";
    }
    const key = name as keyof typeof patientSchema.shape;
    if (!(key in patientSchema.shape)) return undefined;
    const res = patientSchema.shape[key].safeParse(value);
    return res.success ? undefined : res.error.issues[0].message;
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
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

    // Validate with Zod
    const validation = patientSchema.safeParse({ ...formData, nidImage: file });
    if (!validation.success) {
      const fieldErrors = validation.error.flatten().fieldErrors;
      const formatted: Record<string, string> = {};
      Object.entries(fieldErrors).forEach(([key, msg]) => {
        formatted[key] = msg![0];
      });
      setErrors(formatted);
      return;
    }

    // Multipart Form Data
    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => data.append(key, value));
    if (file) data.append("nidImage", file);

    try {
      await axios.post("http://localhost:3000/patient", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast("Registration complete. You can now sign in.");
      setFormData({
        name: "",
        age: "",
        gender: "",
        email: "",
        phone: "",
        address: "",
        nidNumber: "",
        password: "",
      });
      setFile(null);
    } catch (error) {
      const message = axios.isAxiosError(error)
        ? (error.response?.data as { message?: string } | undefined)?.message
        : undefined;
      setSubmitError(message || "Registration failed. Try again.");
    }
  };

  return (
    <div className="flex min-h-screen items-start justify-center bg-page px-4 py-10">
      <div className="w-full max-w-3xl overflow-hidden rounded-lg border border-border bg-surface shadow-2">
        {/* Header bar */}
        <div className="bg-primary px-8 py-6 text-primary-fg">
          <h2 className="text-h2 font-bold">Balaka Pharmacy</h2>
          <p className="mt-1 text-small text-primary-fg/70">
            Join our digital healthcare platform. Secure, fast, and reliable patient
            management.
          </p>
        </div>

        {/* Form */}
        <div className="p-6 md:p-8">
          <h3 className="mb-6 text-h3 font-bold text-t1">Create patient account</h3>

          {submitError && (
            <div className="mb-5">
              <InlineBanner kind="danger" message={submitError} />
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Name */}
            <FormField
              id="name"
              label="Full name"
              name="name"
              placeholder="Only letters"
              value={formData.name}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.name}
              className="md:col-span-2"
            />

            {/* Email & Phone */}
            <FormField
              id="email"
              label="Email (.xyz only)"
              name="email"
              type="email"
              placeholder="you@email.xyz"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.email}
            />
            <FormField
              id="phone"
              label="Phone"
              name="phone"
              type="tel"
              placeholder="01712345678"
              value={formData.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.phone}
            />

            {/* Age & Gender */}
            <FormField
              id="age"
              label="Age"
              name="age"
              type="number"
              placeholder="e.g. 32"
              value={formData.age}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.age}
            />
            <div className="space-y-2">
              <label htmlFor="gender" className="block text-small font-medium text-t2">
                Gender
              </label>
              <select
                id="gender"
                name="gender"
                onChange={handleChange}
                onBlur={handleBlur}
                value={formData.gender}
                className={`${inputBase} cursor-pointer ${formData.gender ? "" : "text-t3"}`}
              >
                <option value="">Select</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
              {errors.gender && (
                <p role="alert" className="text-small text-danger">
                  {errors.gender}
                </p>
              )}
            </div>

            {/* Address */}
            <FormField
              id="address"
              label="Address (optional)"
              name="address"
              placeholder="Your address"
              value={formData.address}
              onChange={handleChange}
              className="md:col-span-2"
            />

            {/* NID Number */}
            <FormField
              id="nidNumber"
              label="NID number (10-17 digits)"
              name="nidNumber"
              placeholder="e.g. 1234567890123"
              value={formData.nidNumber}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.nidNumber}
              className="md:col-span-2"
            />

            {/* NID Image Upload */}
            <div className="space-y-2 md:col-span-2">
              <label htmlFor="nidImage" className="block text-small font-medium text-t2">
                Upload NID image
              </label>
              <input
                id="nidImage"
                type="file"
                onChange={handleFileChange}
                className="block w-full text-small text-t3 file:mr-4 file:h-10 file:cursor-pointer file:rounded-sm file:border-0 file:bg-primary-tint file:px-4 file:font-medium file:text-primary hover:file:bg-surface-sunken"
              />
              {errors.nidImage && (
                <p role="alert" className="text-small text-danger">
                  {errors.nidImage}
                </p>
              )}
            </div>

            {/* Password */}
            <FormField
              id="password"
              label="Password (8+ characters, letters and numbers)"
              name="password"
              type="password"
              placeholder="Choose a password"
              value={formData.password}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.password}
              className="md:col-span-2"
            />

            <Button type="submit" variant="primary" fullWidth className="md:col-span-2">
              Register patient
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}