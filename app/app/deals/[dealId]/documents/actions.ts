"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { uploadDealDocument } from "@/lib/data/deals";

export async function uploadDocumentAction(formData: FormData) {
  const dealId = String(formData.get("dealId") ?? "").trim();
  const fileType = String(formData.get("fileType") ?? "").trim();
  const file = formData.get("file");

  if (!dealId) {
    redirect("/app?error=Missing%20deal%20context");
  }

  if (!fileType) {
    redirect(`/app/deals/${dealId}/documents?error=${encodeURIComponent("Document type is required.")}`);
  }

  if (!(file instanceof File) || file.size === 0) {
    redirect(`/app/deals/${dealId}/documents?error=${encodeURIComponent("Choose a file before uploading.")}`);
  }

  const result = await uploadDealDocument({
    dealId,
    fileName: file.name,
    fileType,
    mimeType: file.type || "application/octet-stream",
    fileBuffer: await file.arrayBuffer()
  });

  if (!result.success) {
    redirect(`/app/deals/${dealId}/documents?error=${encodeURIComponent(result.message)}`);
  }

  revalidatePath(`/app/deals/${dealId}`);
  revalidatePath(`/app/deals/${dealId}/documents`);
  redirect(`/app/deals/${dealId}/documents?success=${encodeURIComponent("Document uploaded successfully.")}`);
}
