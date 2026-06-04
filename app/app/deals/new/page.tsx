import Link from "next/link";
import { DataSourceBanner } from "@/components/app/data-source-banner";
import { DisclaimerBanner } from "@/components/app/disclaimer-banner";
import { SubmitButton } from "@/components/app/submit-button";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { isSupabaseConfigured } from "@/lib/env";
import { createDealAction } from "@/app/app/deals/new/actions";

const dealTypes = [
  "detached house",
  "condo/strata",
  "townhome",
  "tenanted property",
  "new construction",
  "assignment",
  "court/judicial sale",
  "subject-free offer"
];

export default async function NewDealPage({
  searchParams
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const source = isSupabaseConfigured() ? "supabase" : "demo";

  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="New Deal"
        title="Create a transaction workspace"
        description="Capture the basic deal details first, then add documents, AI review, checklist items, and timeline tasks."
      />
      <DisclaimerBanner />
      <DataSourceBanner source={source} />
      <Card className="max-w-3xl">
        <form action={createDealAction} className="space-y-5">
          {error ? (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>
          ) : null}
          <div className="grid gap-5 md:grid-cols-2">
            <label className="space-y-2 text-sm text-slate-700">
              <span className="font-medium">Client names</span>
              <input name="clientNames" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none" placeholder="Mia Chen, Ethan Chen" />
            </label>
            <label className="space-y-2 text-sm text-slate-700">
              <span className="font-medium">Property address</span>
              <input name="propertyAddress" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none" placeholder="1328 W Pender St, Vancouver, BC" required />
            </label>
            <label className="space-y-2 text-sm text-slate-700">
              <span className="font-medium">Buyer / seller side</span>
              <select name="side" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none">
                <option>buyer</option>
                <option>seller</option>
              </select>
            </label>
            <label className="space-y-2 text-sm text-slate-700">
              <span className="font-medium">Deal type</span>
              <select name="dealType" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none">
                {dealTypes.map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </select>
            </label>
            <label className="space-y-2 text-sm text-slate-700">
              <span className="font-medium">Deal status</span>
              <select name="status" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none">
                <option>intake</option>
                <option>active</option>
                <option>subjects</option>
                <option>closing</option>
                <option>completed</option>
              </select>
            </label>
            <label className="space-y-2 text-sm text-slate-700">
              <span className="font-medium">Purchase price</span>
              <input name="purchasePrice" type="number" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none" placeholder="948000" />
            </label>
            <label className="space-y-2 text-sm text-slate-700">
              <span className="font-medium">Deposit amount</span>
              <input name="depositAmount" type="number" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none" placeholder="45000" />
            </label>
            <label className="space-y-2 text-sm text-slate-700">
              <span className="font-medium">Offer date</span>
              <input name="offerDate" type="date" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none" />
            </label>
            <label className="space-y-2 text-sm text-slate-700">
              <span className="font-medium">Subject removal date</span>
              <input name="subjectRemovalDate" type="date" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none" />
            </label>
            <label className="space-y-2 text-sm text-slate-700">
              <span className="font-medium">Completion date</span>
              <input name="completionDate" type="date" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none" />
            </label>
            <label className="space-y-2 text-sm text-slate-700">
              <span className="font-medium">Possession date</span>
              <input name="possessionDate" type="date" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none" />
            </label>
            <label className="space-y-2 text-sm text-slate-700">
              <span className="font-medium">Adjustment date</span>
              <input name="adjustmentDate" type="date" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none" />
            </label>
          </div>
          <p className="rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
            This form now supports real Supabase-backed deal creation. If Supabase is not configured yet, you will stay in demo mode until the env vars are added.
          </p>
          <div className="flex flex-wrap gap-3">
            <SubmitButton idleLabel="Create deal" pendingLabel="Creating deal..." />
            <Link href="/app" className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900">
              Cancel
            </Link>
          </div>
        </form>
      </Card>
    </div>
  );
}
