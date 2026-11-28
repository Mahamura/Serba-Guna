import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

export const SUPABASE_URL = "https://fxowjphwoqztwfqsmyfs.supabase.co";
export const SUPABASE_PUBLISHABLE_KEY = "sb_publishable__9AZ5Of3eVB6MqSucuLMlQ_ymvvriWZ";

export const ORDER_TYPES = {
  READY: "ready",
  PO: "po",
};

export const DELIVERY_METHODS = {
  PICKUP: "pickup",
  DELIVERY: "delivery",
};

export const PAYMENT_METHODS = {
  COD: "cod",
  TRANSFER: "transfer",
  QRIS: "qris",
};

export const PAYMENT_STATUS = {
  BELUM_BAYAR: "belum_bayar",
  MENUNGGU_VERIFIKASI: "menunggu_verifikasi",
  LUNAS: "lunas",
};

export const ORDER_STATUS = {
  MENUNGGU: "Menunggu",
  DIPROSES: "Diproses",
  SIAP_DIANTAR: "Siap / Diantar",
  SELESAI: "Selesai",
  DIBATALKAN: "Dibatalkan",
};

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});