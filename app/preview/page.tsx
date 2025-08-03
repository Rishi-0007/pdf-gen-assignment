import UserDetailPreview from "@/components/UserDetailPreview";
import { Suspense } from "react";

export default function PreviewPage() {
  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      {/* Suspense is good practice for pages that rely on search params */}
      <Suspense fallback={<div>Loading...</div>}>
        <UserDetailPreview />
      </Suspense>
    </main>
  );
}
