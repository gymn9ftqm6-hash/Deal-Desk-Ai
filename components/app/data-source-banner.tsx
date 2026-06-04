import { Card } from "@/components/ui/card";

export function DataSourceBanner({ source }: { source: "supabase" | "demo" }) {
  if (source === "supabase") {
    return (
      <Card className="border-teal-100 bg-teal-50/90 text-sm leading-6 text-teal-900">
        Live workspace mode is on. Deals on this screen are loading from Supabase.
      </Card>
    );
  }

  return (
    <Card className="border-sky-100 bg-sky-50/90 text-sm leading-6 text-sky-900">
      Demo mode is active because Supabase env vars are not configured yet. The UI is live, but seeded example data is still being shown.
    </Card>
  );
}
