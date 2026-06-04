import { signOutAction } from "@/app/auth/sign-in/actions";

export function SignOutButton() {
  return (
    <form action={signOutAction}>
      <button
        type="submit"
        className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:border-slate-300"
      >
        Sign out
      </button>
    </form>
  );
}
