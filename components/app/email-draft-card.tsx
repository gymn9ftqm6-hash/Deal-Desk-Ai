import { Card } from "@/components/ui/card";
import { EmailDraft } from "@/lib/types";

export function EmailDraftCard({ draft }: { draft: EmailDraft }) {
  return (
    <Card className="space-y-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-teal-700">{draft.templateType}</p>
        <h3 className="mt-2 text-lg font-semibold text-slate-900">{draft.subject}</h3>
      </div>
      <textarea
        defaultValue={draft.body}
        className="min-h-56 w-full rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-700 outline-none transition focus:border-slate-400"
      />
      <p className="text-xs leading-5 text-slate-500">
        Draft only. Review wording, facts, recipients, and brokerage requirements before sending.
      </p>
    </Card>
  );
}
