import { SubmitButton } from "@/components/app/submit-button";
import { Card } from "@/components/ui/card";

type DocumentUploadFormProps = {
  dealId: string;
  uploadTypes: string[];
  action: (formData: FormData) => void | Promise<void>;
  message?: string;
  messageTone?: "success" | "error";
};

export function DocumentUploadForm({
  dealId,
  uploadTypes,
  action,
  message,
  messageTone = "success"
}: DocumentUploadFormProps) {
  return (
    <Card className="space-y-5">
      <form action={action} className="space-y-5">
        <input type="hidden" name="dealId" value={dealId} />
        {message ? (
          <div
            className={
              messageTone === "success"
                ? "rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
                : "rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
            }
          >
            {message}
          </div>
        ) : null}
        <div className="grid gap-5 md:grid-cols-2">
          <label className="space-y-2 text-sm text-slate-700">
            <span className="font-medium">Document type</span>
            <select name="fileType" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none">
              {uploadTypes.map((type) => (
                <option key={type}>{type}</option>
              ))}
            </select>
          </label>
          <label className="space-y-2 text-sm text-slate-700">
            <span className="font-medium">Choose file</span>
            <input
              name="file"
              type="file"
              className="w-full rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 outline-none file:mr-4 file:rounded-full file:border file:border-teal-700 file:bg-teal-600 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white"
              required
            />
          </label>
        </div>
        <p className="rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
          Uploaded files are stored in Supabase Storage for V1, and a metadata record is saved to the `documents` table. AI extraction and OCR can be connected next.
        </p>
        <div className="flex flex-wrap gap-3">
          <SubmitButton idleLabel="Upload document" pendingLabel="Uploading..." />
        </div>
      </form>
    </Card>
  );
}
