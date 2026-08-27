"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import Avatar from "../../../components/ui/Avatar";
import Skeleton from "../../../components/ui/Skeleton";

interface PatientProfile {
  name?: string;
  fullName?: string;
  email?: string;
  medicalRecord?: { bloodGroup?: string; allergies?: string };
}

export default function DynamicPatientView() {
  const params = useParams();
  const router = useRouter();
  const [patientData, setPatientData] = useState<PatientProfile | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (params?.id && token) {
      axios
        .get(`http://localhost:3000/patient/${params.id}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) =>
          setPatientData((res.data?.data ? res.data.data : res.data) as PatientProfile),
        )
        .catch((err) => console.error("Error on dynamic route fetch:", err));
    }
  }, [params?.id]);

  return (
    <div className="min-h-screen bg-page p-8">
      <Button variant="secondary" icon="chevronLeft" onClick={() => router.push("/dashboard")}>
        Back to dashboard
      </Button>

      <div className="mt-6 max-w-2xl">
        <Card>
          <div className="mb-6 flex items-center gap-3">
            <Avatar size="lg" initials={(patientData?.name || "P").charAt(0)} />
            <div>
              <h1 className="text-h2 font-bold text-t1">
                {patientData?.name || patientData?.fullName || "Patient details"}
              </h1>
              <p className="text-small text-t3">Patient profile</p>
            </div>
          </div>

          {patientData ? (
            <dl className="divide-y divide-divider">
              <div className="flex justify-between py-3">
                <dt className="text-small text-t3">Name</dt>
                <dd className="text-body font-medium text-t1">
                  {patientData.name || patientData.fullName}
                </dd>
              </div>
              <div className="flex justify-between py-3">
                <dt className="text-small text-t3">Email</dt>
                <dd className="text-body font-medium text-t1">{patientData.email}</dd>
              </div>
              <div className="flex justify-between py-3">
                <dt className="text-small text-t3">Blood group</dt>
                <dd className="text-body font-medium text-t1">
                  {patientData.medicalRecord?.bloodGroup || "None"}
                </dd>
              </div>
              <div className="flex justify-between py-3">
                <dt className="text-small text-t3">Allergies</dt>
                <dd className="text-body font-medium text-t1">
                  {patientData.medicalRecord?.allergies || "None"}
                </dd>
              </div>
            </dl>
          ) : (
            <div className="space-y-3" aria-busy="true">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}