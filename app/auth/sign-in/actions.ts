"use server";

import { redirect } from "next/navigation";
import { getAppUrl, isSupabaseConfigured } from "@/lib/env";
import { getSupabaseAdminClient, getSupabaseServerClient } from "@/lib/supabase/server";

async function ensureProfile(userId: string, email: string, name?: string) {
  const admin = getSupabaseAdminClient();

  if (!admin) {
    return;
  }

  await admin.from("users").upsert(
    {
      id: userId,
      email,
      name: name?.trim() || email.split("@")[0],
      role: "realtor"
    },
    { onConflict: "id" }
  );
}

export async function signInAction(formData: FormData) {
  if (!isSupabaseConfigured()) {
    redirect("/auth/sign-in?error=Add%20Supabase%20env%20vars%20to%20enable%20sign-in");
  }

  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "").trim();

  if (!email || !password) {
    redirect("/auth/sign-in?error=Email%20and%20password%20are%20required");
  }

  const supabase = await getSupabaseServerClient();

  if (!supabase) {
    redirect("/auth/sign-in?error=Supabase%20client%20could%20not%20be%20created");
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  });

  if (error || !data.user) {
    redirect(`/auth/sign-in?error=${encodeURIComponent(error?.message ?? "Could not sign in")}`);
  }

  await ensureProfile(data.user.id, data.user.email ?? email);
  redirect("/app");
}

export async function signUpAction(formData: FormData) {
  if (!isSupabaseConfigured()) {
    redirect("/auth/sign-in?error=Add%20Supabase%20env%20vars%20to%20enable%20sign-up");
  }

  const fullName = String(formData.get("fullName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "").trim();
  const brokerage = String(formData.get("brokerage") ?? "").trim();

  if (!email || !password) {
    redirect("/auth/sign-in?error=Email%20and%20password%20are%20required");
  }

  const supabase = await getSupabaseServerClient();

  if (!supabase) {
    redirect("/auth/sign-in?error=Supabase%20client%20could%20not%20be%20created");
  }

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${getAppUrl()}/auth/sign-in`,
      data: {
        full_name: fullName,
        brokerage
      }
    }
  });

  if (error || !data.user) {
    redirect(`/auth/sign-in?error=${encodeURIComponent(error?.message ?? "Could not create account")}`);
  }

  await ensureProfile(data.user.id, data.user.email ?? email, fullName);

  if (data.session) {
    redirect("/app");
  }

  redirect("/auth/sign-in?success=Account%20created.%20Check%20your%20email%20if%20confirmation%20is%20enabled.");
}

export async function signOutAction() {
  const supabase = await getSupabaseServerClient();

  if (supabase) {
    await supabase.auth.signOut();
  }

  redirect("/auth/sign-in");
}
