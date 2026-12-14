import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export type Deck = { id: string; name: string; created_at: string };
export type Card = {
  id: string;
  deck_id: string;
  front: string;
  back: string;
  box: number;
  created_at: string;
};

let client: SupabaseClient | undefined;

// Server-only Supabase client using the secret key. Never import from client components.
export function db(): SupabaseClient {
  if (client) return client;
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) {
    throw new Error("Missing SUPABASE_URL or SUPABASE_SECRET_KEY environment variable.");
  }
  client = createClient(url, key, { auth: { persistSession: false } });
  return client;
}
