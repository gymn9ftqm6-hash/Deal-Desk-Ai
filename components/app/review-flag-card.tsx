import { AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ReviewFlag } from "@/lib/types";

export function ReviewFlagCard({ flag }: { flag: ReviewFlag }) {
  return (
    <Card className="space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="rounded-2xl bg-amber-100 p-3 text-amber-700">
            <AlertCircle className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-semibold text-slate-900">Potential issue</p>
            <h3 className="text-lg font-semibold text-slate-900">{flag.issue}</h3>
          </div>
        </div>
        <Badge tone={flag.severity === "high" ? "danger" : flag.severity === "medium" ? "warning" : "info"}>
          {flag.severity}
        </Badge>
      </div>
      <div className="space-y-3 text-sm leading-6 text-slate-600">
        <p>
          <strong className="text-slate-900">Why it matters:</strong> {flag.whyItMatters}
        </p>
        <p>
          <strong className="text-slate-900">Suggested next step:</strong> {flag.suggestedNextStep}
        </p>
        <p className="rounded-2xl bg-slate-50 p-3 text-slate-500">{flag.disclaimer}</p>
      </div>
    </Card>
  );
}
