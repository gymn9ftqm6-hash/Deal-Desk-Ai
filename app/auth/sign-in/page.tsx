import Link from "next/link";
import { DisclaimerBanner } from "@/components/app/disclaimer-banner";
import { SubmitButton } from "@/components/app/submit-button";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { isSupabaseConfigured } from "@/lib/env";
import { signInAction, signUpAction } from "@/app/auth/sign-in/actions";

export default async function SignInPage({
  searchParams
}: {
  searchParams: Promise<{ error?: string; success?: string }>;
}) {
  const { error, success } = await searchParams;
  const configured = isSupabaseConfigured();

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(20,184,166,0.18),_transparent_30%),linear-gradient(180deg,_#f3f7f6_0%,_#eef4f8_100%)] px-5 py-8 lg:px-10">
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1fr_0.92fr]">
        <div className="space-y-6">
          <SectionHeading
            eyebrow="Secure Workspace"
            title="Sign in to your DealDesk AI workspace"
            description="Create a private, deal-by-deal coordination workspace for your own transactions. User accounts help keep files, tasks, and drafts tied to the correct Realtor."
          />
          <DisclaimerBanner />
          {!configured ? (
            <Card className="border-sky-100 bg-sky-50/90 text-sm leading-6 text-sky-900">
              Supabase auth is wired in, but this project still needs `.env.local` values before sign-in will work.
            </Card>
          ) : null}
          {error ? <Card className="border-rose-100 bg-rose-50/90 text-sm text-rose-700">{error}</Card> : null}
          {success ? <Card className="border-emerald-100 bg-emerald-50/90 text-sm text-emerald-700">{success}</Card> : null}
          <Card className="space-y-4">
            <h2 className="text-xl font-semibold text-slate-900">Why sign-in matters</h2>
            <div className="space-y-3 text-sm leading-6 text-slate-600">
              <p>Deal files should belong to a specific Realtor or coordinator, not a shared anonymous session.</p>
              <p>Auth is also the foundation for brokerage permissions, task accountability, and secure document access.</p>
              <p>AI outputs remain drafts only and must still be reviewed by the Realtor, managing broker, and/or lawyer before use.</p>
            </div>
            <Link href="/" className="inline-flex text-sm font-semibold text-slate-900 underline-offset-4 hover:underline">
              Back to home
            </Link>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-teal-700">Returning user</p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-900">Sign in</h2>
            </div>
            <form action={signInAction} className="space-y-4">
              <label className="block space-y-2 text-sm text-slate-700">
                <span className="font-medium">Email</span>
                <input name="email" type="email" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none" required />
              </label>
              <label className="block space-y-2 text-sm text-slate-700">
                <span className="font-medium">Password</span>
                <input name="password" type="password" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none" required />
              </label>
              <SubmitButton idleLabel="Sign in" pendingLabel="Signing in..." />
            </form>
          </Card>

          <Card className="space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-teal-700">New account</p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-900">Create account</h2>
            </div>
            <form action={signUpAction} className="space-y-4">
              <label className="block space-y-2 text-sm text-slate-700">
                <span className="font-medium">Full name</span>
                <input name="fullName" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none" placeholder="Jamie Realtor" />
              </label>
              <label className="block space-y-2 text-sm text-slate-700">
                <span className="font-medium">Brokerage</span>
                <input name="brokerage" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none" placeholder="Example Realty" />
              </label>
              <label className="block space-y-2 text-sm text-slate-700">
                <span className="font-medium">Email</span>
                <input name="email" type="email" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none" required />
              </label>
              <label className="block space-y-2 text-sm text-slate-700">
                <span className="font-medium">Password</span>
                <input name="password" type="password" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none" minLength={8} required />
              </label>
              <SubmitButton idleLabel="Create account" pendingLabel="Creating account..." />
            </form>
          </Card>
        </div>
      </div>
    </main>
  );
}
