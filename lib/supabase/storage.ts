import { getSupabaseBrowserClient } from "@/lib/supabase/client";

export async function uploadDealDocument(dealId: string, file: File) {
  const supabase = getSupabaseBrowserClient();

  if (!supabase) {
    return {
      success: false,
      message: "Supabase is not configured. Upload UI is ready, but storage connection still needs env vars."
    };
  }

  const storagePath = `${dealId}/${Date.now()}-${file.name}`;
  const bucket = process.env.NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET ?? process.env.SUPABASE_STORAGE_BUCKET ?? "deal-documents";

  const { error } = await supabase.storage.from(bucket).upload(storagePath, file);

  if (error) {
    return {
      success: false,
      message: error.message
    };
  }

  return {
    success: true,
    storagePath
  };
}
