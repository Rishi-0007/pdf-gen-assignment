"use client";
import { useSearchParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Download, ArrowLeft } from "lucide-react";
import React from "react";

import { generateAndDownloadPdf } from "@/lib/pdf";
import { UserFormData } from "@/lib/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

// A small, local component for displaying a field in the preview
const PreviewField = ({
  label,
  value,
  multiline = false,
}: {
  label: string;
  value: string;
  multiline?: boolean;
}) => (
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 items-start">
    <p className="font-semibold text-foreground">{label}</p>
    {multiline ? (
      <p className="col-span-1 sm:col-span-2 text-muted-foreground whitespace-pre-wrap">
        {value}
      </p>
    ) : (
      <p className="col-span-1 sm:col-span-2 text-muted-foreground">{value}</p>
    )}
  </div>
);

export default function UserDetailPreview() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Reconstruct form data from URL parameters
  const formData: UserFormData = {
    name: searchParams.get("name") || "",
    email: searchParams.get("email") || "",
    phone: searchParams.get("phone") || "",
    position: searchParams.get("position") || "",
    description: searchParams.get("description") || "",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-2xl"
    >
      <div className="mb-6">
        <Button variant="ghost" onClick={() => router.back()}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
      </div>

      <Card>
        <CardContent className="p-8 sm:p-12">
          <div className="space-y-6">
            <PreviewField label="Name:" value={formData.name} />
            <PreviewField label="Email:" value={formData.email} />
            <PreviewField label="Phone Number:" value={formData.phone} />
            <PreviewField label="Position:" value={formData.position} />
            <PreviewField
              label="Description:"
              value={formData.description}
              multiline
            />
          </div>
        </CardContent>
      </Card>

      <div className="mt-8">
        <Button
          onClick={() => generateAndDownloadPdf(formData)}
          className="w-full py-6 text-lg btn-custom"
        >
          <Download className="mr-2 h-5 w-5" />
          Download PDF
        </Button>
      </div>
    </motion.div>
  );
}
