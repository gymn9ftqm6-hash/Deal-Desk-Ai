"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createDeal } from "@/lib/data/deals";
import { DealStatus, DealType } from "@/lib/types";

function parseCurrency(raw: FormDataEntryValue | null) {
  if (typeof raw !== "string" || raw.trim() === "") {
    return undefined;
  }

  const parsed = Number(raw);
  return Number.isFinite(parsed) ? parsed : undefined;
}

function parseDate(raw: FormDataEntryValue | null) {
  if (typeof raw !== "string" || raw.trim() === "") {
    return undefined;
  }

  return raw;
}

export async function createDealAction(formData: FormData) {
  const clientNames = String(formData.get("clientNames") ?? "")
    .split(",")
    .map((name) => name.trim())
    .filter(Boolean);
  const propertyAddress = String(formData.get("propertyAddress") ?? "").trim();
  const side = String(formData.get("side") ?? "buyer") as "buyer" | "seller";
  const dealType = String(formData.get("dealType") ?? "detached house") as DealType;
  const status = String(formData.get("status") ?? "intake") as DealStatus;

  if (!propertyAddress) {
    redirect("/app/deals/new?error=Property%20address%20is%20required");
  }

  const result = await createDeal({
    clientNames,
    propertyAddress,
    side,
    dealType,
    status,
    purchasePrice: parseCurrency(formData.get("purchasePrice")),
    depositAmount: parseCurrency(formData.get("depositAmount")),
    offerDate: parseDate(formData.get("offerDate")),
    subjectRemovalDate: parseDate(formData.get("subjectRemovalDate")),
    completionDate: parseDate(formData.get("completionDate")),
    possessionDate: parseDate(formData.get("possessionDate")),
    adjustmentDate: parseDate(formData.get("adjustmentDate"))
  });

  if (!result.success) {
    redirect(`/app/deals/new?error=${encodeURIComponent(result.message)}`);
  }

  revalidatePath("/app");
  redirect(`/app/deals/${result.dealId}`);
}
