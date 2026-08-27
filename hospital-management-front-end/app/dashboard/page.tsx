"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import FormField from "../../components/ui/FormField";
import InlineBanner from "../../components/ui/InlineBanner";
import Sheet from "../../components/ui/Sheet";
import Avatar from "../../components/ui/Avatar";
import Skeleton from "../../components/ui/Skeleton";
import { Icon, type IconName } from "../../components/ui/Icon";
import { useToast } from "../../components/ui/Toast";

const navItems: { id: string; label: string; icon: IconName }[] = [
  { id: "profile", label: "My profile", icon: "person" },
  { id: "appointments", label: "Appointments", icon: "calendar" },
  { id: "medical", label: "Medical records", icon: "document" },
];

interface Appointment {
  id: number;
  doctorName: string;
  appointmentDate: string;
}

interface Patient {
  name?: string;
  fullName?: string;
  email?: string;
  phone?: string;
  gender?: string;
  age?: number | string;
  nidNumber?: string;
  medicalRecord?: { bloodGroup?: string; allergies?: string };
  appointments?: Appointment[];
}

function getApiError(error: unknown, fallback: string) {
  return axios.isAxiosError(error)
    ? (error.response?.data as { message?: string } | undefined)?.message || fallback
    : fallback;
}

export default function PatientDashboard() {
  const router = useRouter();
  const toast = useToast();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [activeTab, setActiveTab] = useState("profile");
  const [loading, setLoading] = useState(true);

  // Form States
  const [apptData, setApptData] = useState({ doctorName: "", appointmentDate: "" });
  const [apptError, setApptError] = useState("");

  // Medical Data State
  const [medicalData, setMedicalData] = useState({ bloodGroup: "", allergies: "" });
  const [isUpdatingMedical, setIsUpdatingMedical] = useState(false);
  const [medicalError, setMedicalError] = useState("");

  // Cancel confirmation sheet
  const [cancelTarget, setCancelTarget] = useState<null | { id: number; doctor: string }>(null);
  const [cancelPassword, setCancelPassword] = useState("");
  const [cancelError, setCancelError] = useState("");
  const [cancelling, setCancelling] = useState(false);

  useEffect(() => {
    const patientId = localStorage.getItem("patientId");
    const token = localStorage.getItem("access_token");

    if (!patientId || !token || patientId === "undefined" || token === "undefined") {
      localStorage.clear();
      router.push("/login");
      return;
    }

    fetchPatientData(patientId, token);
  }, []);

  const fetchPatientData = async (id: string, token: string) => {
    try {
      const response = await axios.get(`http://localhost:3000/patient/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const patientData = response.data?.data ? response.data.data : response.data;
      setPatient(patientData as Patient);

      if (patientData?.medicalRecord) {
        setMedicalData({
          bloodGroup: patientData.medicalRecord.bloodGroup || "",
          allergies: patientData.medicalRecord.allergies || "",
        });
      }
    } catch (error) {
      console.error("Failed to fetch data:", error);
    } finally {
      setLoading(false);
    }
  };

  // Create appointment
  const handleBookAppointment = async (e: React.FormEvent) => {
    e.preventDefault();
    const id = localStorage.getItem("patientId");
    const token = localStorage.getItem("access_token");

    if (!id || !token) return;
    setApptError("");

    try {
      await axios.post(
        `http://localhost:3000/patient/${id}/appointment`,
        apptData,
        { headers: { Authorization: `Bearer ${token}` } },
      );
      toast("Appointment booked.");
      setApptData({ doctorName: "", appointmentDate: "" });
      fetchPatientData(id, token);
    } catch (error) {
      setApptError(getApiError(error, "Couldn't book. Try again."));
    }
  };

  // Cancel appointment via confirmation sheet
  const handleConfirmCancel = async () => {
    const id = localStorage.getItem("patientId");
    const token = localStorage.getItem("access_token");
    if (!id || !token || !cancelTarget) return;

    if (!cancelPassword.trim()) {
      setCancelError("Enter your password to cancel.");
      return;
    }

    setCancelling(true);
    try {
      await axios.delete(
        `http://localhost:3000/patient/${id}/appointment/${cancelTarget.id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "x-confirm-password": cancelPassword,
          },
        },
      );

      toast("Appointment cancelled.");
      setCancelTarget(null);
      setCancelPassword("");
      setCancelError("");
      fetchPatientData(id, token);
    } catch (error) {
      setCancelError(getApiError(error, "Couldn't cancel. Try again."));
    } finally {
      setCancelling(false);
    }
  };

  const handlePatchMedical = async (e: React.FormEvent) => {
    e.preventDefault();
    const id = localStorage.getItem("patientId");
    const token = localStorage.getItem("access_token");

    if (!id || !token) return;
    setIsUpdatingMedical(true);
    setMedicalError("");

    try {
      await axios.patch(
        `http://localhost:3000/patient/${id}/medical-record`,
        medicalData,
        { headers: { Authorization: `Bearer ${token}` } },
      );

      toast("Medical record updated.");
      fetchPatientData(id, token);
    } catch (error) {
      setMedicalError(getApiError(error, "Couldn't update. Try again."));
    } finally {
      setIsUpdatingMedical(false);
    }
  };

  const handleViewDynamicProfile = () => {
    const id = localStorage.getItem("patientId");
    if (id) {
      router.push(`/patient/${id}`);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    router.push("/login");
  };

  const rawName = patient?.name || patient?.fullName || "";
  const firstName = rawName ? rawName.split(" ")[0] : "User";

  if (loading) {
    return (
      <div className="min-h-screen bg-page p-8">
        <div className="mx-auto max-w-[1200px]">
          <Skeleton className="h-24 w-full" />
          <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
            <div className="space-y-6 xl:col-span-2">
              <Skeleton className="h-48 w-full" />
              <Skeleton className="h-48 w-full" />
            </div>
            <Skeleton className="h-48 w-full" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-page font-sans">
      {/* Sidebar */}
      <aside className="flex w-64 shrink-0 flex-col border-r border-border bg-surface p-6">
        <div className="mb-8">
          <h1 className="text-lead font-bold text-t1">
            Balaka<span className="text-primary">CARE</span>
          </h1>
          <p className="mt-1 text-caption font-medium text-t3">Patient portal</p>
        </div>

        <nav className="flex-1 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`flex w-full items-center gap-3 rounded-sm px-4 py-3 text-small font-medium transition-colors cursor-pointer ${
                activeTab === item.id
                  ? "bg-primary-tint text-primary"
                  : "text-t2 hover:bg-surface-sunken hover:text-t1"
              }`}
            >
              <Icon name={item.icon} size={18} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="space-y-2">
          <Button variant="secondary" size="doctor" fullWidth onClick={handleViewDynamicProfile}>
            View profile
          </Button>
          <Button variant="ghost" size="doctor" icon="logout" fullWidth onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </aside>

      {/* Main Panel */}
      <main className="flex-1 overflow-y-auto p-8">
        <header className="mb-8 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-h2 font-bold text-t1">Hello, {firstName}</h2>
            <p className="text-small text-t2">Manage your healthcare solutions.</p>
          </div>
          <div className="flex items-center gap-3 rounded-sm border border-border bg-surface p-3">
            <Avatar size="sm" initials={firstName.charAt(0)} />
            <div className="text-right">
              <p className="text-small font-bold text-t1">{patient?.email}</p>
              <p className="flex items-center gap-1 text-caption font-bold text-success">
                <Icon name="shieldCheck" size={12} />
                Verified patient
              </p>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          {/* Profile tab layout */}
          {activeTab === "profile" && (
            <div className="space-y-6 xl:col-span-2">
              <Card>
                <h3 className="mb-6 text-h3 font-bold text-t1">Personal details</h3>
                <div className="grid grid-cols-2 gap-x-6 gap-y-6">
                  <div>
                    <p className="text-caption font-bold text-t3">Full name</p>
                    <p className="mt-1 text-body font-medium text-t1">{rawName || "N/A"}</p>
                  </div>
                  <div>
                    <p className="text-caption font-bold text-t3">Phone number</p>
                    <p className="mt-1 text-body font-medium text-t1">{patient?.phone || "N/A"}</p>
                  </div>
                  <div>
                    <p className="text-caption font-bold text-t3">NID number</p>
                    <p className="mt-1 text-body font-medium text-t1">{patient?.nidNumber || "N/A"}</p>
                  </div>
                  <div>
                    <p className="text-caption font-bold text-t3">Gender / age</p>
                    <p className="mt-1 text-body font-medium text-t1">
                      {patient?.gender || "N/A"} / {patient?.age || "N/A"} years
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {/* Appointments tab layout */}
          {activeTab === "appointments" && (
            <div className="space-y-6 xl:col-span-2">
              <Card>
                <h3 className="mb-6 text-h3 font-bold text-t1">New appointment</h3>
                {apptError && <InlineBanner kind="danger" message={apptError} className="mb-4" />}
                <form onSubmit={handleBookAppointment} className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <FormField
                    id="doctorName"
                    label="Doctor name"
                    name="doctorName"
                    placeholder="Dr. example"
                    value={apptData.doctorName}
                    onChange={(e) => setApptData({ ...apptData, doctorName: e.target.value })}
                    required
                  />
                  <FormField
                    id="appointmentDate"
                    label="Appointment date"
                    name="appointmentDate"
                    type="date"
                    value={apptData.appointmentDate}
                    onChange={(e) =>
                      setApptData({ ...apptData, appointmentDate: e.target.value })
                    }
                    required
                  />
                  <Button type="submit" variant="primary" fullWidth className="md:col-span-2">
                    Confirm appointment
                  </Button>
                </form>
              </Card>

              <Card>
                <h3 className="mb-6 text-h3 font-bold text-t1">Upcoming schedule</h3>
                <div className="space-y-3">
                  {patient?.appointments?.map((appt: Appointment) => (
                    <div
                      key={appt.id}
                      className="flex items-center justify-between gap-3 rounded-md bg-success-bg p-4"
                    >
                      <div className="min-w-0">
                        <p className="font-bold text-t1">Dr. {appt.doctorName}</p>
                        <p className="text-small text-t2">{appt.appointmentDate}</p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <span className="rounded-pill border border-border bg-surface px-3 py-1 text-caption font-bold text-success">
                          Confirmed
                        </span>
                        <button
                          type="button"
                          onClick={() => setCancelTarget({ id: appt.id, doctor: `Dr. ${appt.doctorName}` })}
                          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-pill border border-border bg-surface px-3 text-caption font-bold text-danger transition-colors hover:bg-danger-bg cursor-pointer"
                        >
                          <Icon name="trash" size={14} />
                          Cancel
                        </button>
                      </div>
                    </div>
                  ))}
                  {(!patient?.appointments || patient.appointments.length === 0) && (
                    <p className="py-4 text-center text-small italic text-t3">
                      No upcoming appointments.
                    </p>
                  )}
                </div>
              </Card>
            </div>
          )}

          {/* Medical records tab layout */}
          {activeTab === "medical" && (
            <div className="space-y-6 xl:col-span-2">
              <Card>
                <div className="mb-6">
                  <h3 className="text-h3 font-bold text-t1">Update medical record</h3>
                  <p className="mt-1 text-small text-t3">Keep your record up to date</p>
                </div>

                {medicalError && <InlineBanner kind="danger" message={medicalError} className="mb-4" />}

                <form onSubmit={handlePatchMedical} className="space-y-6">
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <label htmlFor="bloodGroup" className="block text-small font-medium text-t2">
                        Blood group
                      </label>
                      <select
                        id="bloodGroup"
                        className="h-12 w-full cursor-pointer rounded-sm border border-border bg-surface px-3 text-body text-t1 outline-none transition-colors focus:border-primary"
                        value={medicalData.bloodGroup}
                        onChange={(e) =>
                          setMedicalData({ ...medicalData, bloodGroup: e.target.value })
                        }
                        required
                      >
                        <option value="">Select group</option>
                        {["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"].map((g) => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="allergies" className="block text-small font-medium text-t2">
                        Known allergies
                      </label>
                      <input
                        id="allergies"
                        type="text"
                        placeholder="e.g. Peanuts, Penicillin"
                        className="h-12 w-full rounded-sm border border-border bg-surface px-3 text-body text-t1 outline-none transition-colors placeholder:text-t3 focus:border-primary"
                        value={medicalData.allergies}
                        onChange={(e) =>
                          setMedicalData({ ...medicalData, allergies: e.target.value })
                        }
                      />
                    </div>
                  </div>
                  <Button type="submit" variant="primary" fullWidth disabled={isUpdatingMedical}>
                    {isUpdatingMedical ? "Updating..." : "Save medical record"}
                  </Button>
                </form>
              </Card>
            </div>
          )}

          {/* Metric layout card */}
          <div className="space-y-6">
            <div className="relative overflow-hidden rounded-lg bg-primary p-8 text-primary-fg shadow-1">
              <div className="relative z-10">
                <p className="text-caption font-bold text-primary-fg/70">Active status</p>
                <p className="mt-2 text-h2 font-bold">Healthy</p>
                <div className="mt-6 flex gap-2">
                  <span className="h-2 w-2 rounded-pill bg-primary-fg/80"></span>
                  <span className="h-2 w-2 rounded-pill bg-primary-fg/40"></span>
                  <span className="h-2 w-2 rounded-pill bg-primary-fg/20"></span>
                </div>
              </div>
              <div className="absolute -right-16 -top-16 h-32 w-32 rounded-pill bg-primary-fg/10"></div>
            </div>
          </div>
        </div>
      </main>

      {/* Cancel appointment confirmation sheet */}
      <Sheet
        open={!!cancelTarget}
        onClose={() => {
          setCancelTarget(null);
          setCancelPassword("");
          setCancelError("");
        }}
        title="Cancel appointment"
      >
        <p className="text-small text-t2">
          This will cancel your appointment with{" "}
          <span className="font-bold text-t1">{cancelTarget?.doctor}</span>. Enter your password
          to continue.
        </p>
        <div className="mt-4">
          {cancelError && <InlineBanner kind="danger" message={cancelError} className="mb-4" />}
          <FormField
            id="cancelPassword"
            label="Password"
            type="password"
            placeholder="Your password"
            value={cancelPassword}
            onChange={(e) => setCancelPassword(e.target.value)}
            autoComplete="current-password"
          />
        </div>
        <div className="mt-5 flex justify-end gap-3">
          <Button
            variant="secondary"
            onClick={() => {
              setCancelTarget(null);
              setCancelPassword("");
              setCancelError("");
            }}
          >
            Keep appointment
          </Button>
          <Button variant="danger" icon="trash" onClick={handleConfirmCancel} disabled={cancelling}>
            {cancelling ? "Cancelling..." : "Cancel appointment"}
          </Button>
        </div>
      </Sheet>
    </div>
  );
}