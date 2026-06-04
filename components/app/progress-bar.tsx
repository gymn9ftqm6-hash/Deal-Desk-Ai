import { percentage } from "@/lib/utils";

export function ProgressBar({ completed, total }: { completed: number; total: number }) {
  const width = percentage(completed, total);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm text-slate-600">
        <span>Checklist progress</span>
        <span>{width}% complete</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-slate-100">
        <div className="h-full rounded-full bg-teal-500" style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}
