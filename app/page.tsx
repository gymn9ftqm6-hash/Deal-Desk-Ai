import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(20,184,166,0.18),_transparent_30%),linear-gradient(180deg,_#f3f7f6_0%,_#eef4f8_100%)] p-6">
      <div className="max-w-3xl rounded-[32px] border border-white/60 bg-white/85 p-8 shadow-[0_20px_70px_-35px_rgba(15,23,42,0.45)] backdrop-blur">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-teal-700">DealDesk AI</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900">Paperwork support for BC real estate deals</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
          Upload deal documents, surface potential paperwork gaps, build transaction checklists, draft follow-up emails, and track critical dates in one mobile-first workspace.
        </p>
        <p className="mt-4 rounded-3xl bg-amber-50 p-4 text-sm leading-6 text-amber-900">
          AI outputs are drafts only and must be reviewed by the Realtor, managing broker, or lawyer before use. This app does not provide legal advice.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/app" className="rounded-full border border-teal-700 bg-teal-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700">
            Open app
          </Link>
          <Link href="/app/deals/new" className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900">
            Create sample deal
          </Link>
        </div>
      </div>
    </main>
  );
}
