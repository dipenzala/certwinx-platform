// ============================================================================
// CERTWINX REAL SUPABASE CLIENT & AUTH LAYER
// Uses PostgreSQL via Supabase (@supabase/supabase-js).
// Zero dummy hardcoded admin credentials. Zero localStorage as source of truth.
// ============================================================================

import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || '';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(
  SUPABASE_URL &&
    SUPABASE_ANON_KEY &&
    SUPABASE_URL.startsWith('http') &&
    !SUPABASE_URL.includes('your-project-ref')
);

export const supabase = isSupabaseConfigured
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

const NOT_CONFIGURED_ERROR =
  'Database backend (Supabase) is not configured yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your environment.';

// ----------------------------------------------------------------------------
// AUTHENTICATION (Real Supabase Auth Only — No Hardcoded Passwords)
// ----------------------------------------------------------------------------
export async function signIn(email, password) {
  if (!isSupabaseConfigured) {
    return { success: false, error: NOT_CONFIGURED_ERROR };
  }
  const { data, error } = await supabase.auth.signInWithPassword({
    email: String(email || '').trim().toLowerCase(),
    password: String(password || ''),
  });
  if (error) return { success: false, error: error.message };
  return { success: true, data };
}

export async function signUp(email, password, fullName = '') {
  if (!isSupabaseConfigured) {
    return { success: false, error: NOT_CONFIGURED_ERROR };
  }
  const { data, error } = await supabase.auth.signUp({
    email: String(email || '').trim().toLowerCase(),
    password: String(password || ''),
    options: {
      data: { full_name: String(fullName || '').trim() },
    },
  });
  if (error) return { success: false, error: error.message };
  return { success: true, data };
}

export async function resetPassword(email) {
  if (!isSupabaseConfigured) {
    return { success: false, error: NOT_CONFIGURED_ERROR };
  }
  const redirectTo =
    typeof window !== 'undefined' ? `${window.location.origin}/client/login` : undefined;
  const { error } = await supabase.auth.resetPasswordForEmail(
    String(email || '').trim().toLowerCase(),
    { redirectTo }
  );
  if (error) return { success: false, error: error.message };
  return { success: true };
}

export async function signOut() {
  if (!isSupabaseConfigured) return { success: true };
  const { error } = await supabase.auth.signOut();
  if (error) return { success: false, error: error.message };
  return { success: true };
}

export async function getSession() {
  if (!isSupabaseConfigured) {
    return { success: false, session: null, configured: false };
  }
  const { data, error } = await supabase.auth.getSession();
  if (error) return { success: false, session: null, error: error.message, configured: true };
  return { success: Boolean(data?.session), session: data?.session || null, configured: true };
}

export async function getCurrentUser() {
  const { session } = await getSession();
  return session?.user || null;
}

export async function getUserRolesAndProfile(userId) {
  if (!isSupabaseConfigured || !userId) return { profile: null, roles: [] };
  const [{ data: profile }, { data: roleRows }] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', userId).maybeSingle(),
    supabase
      .from('user_roles')
      .select('roles(slug, name)')
      .eq('user_id', userId),
  ]);
  const roles = (roleRows || []).map((r) => r.roles?.slug).filter(Boolean);
  return { profile: profile || null, roles };
}

// ----------------------------------------------------------------------------
// LEAD SUBMISSION (Always goes through /api/contact -> PostgreSQL + Email)
// ----------------------------------------------------------------------------
export async function submitLead(formData = {}) {
  const payload = {
    name: String(formData.name || formData.fullName || '').trim(),
    phone: String(formData.phone || formData.mobile || '').trim(),
    email: String(formData.email || '').trim(),
    company: String(formData.company || '').trim(),
    city: String(formData.city || '').trim(),
    state: String(formData.state || '').trim(),
    service: String(formData.service || formData.subject || 'IT & Digital Solutions').trim(),
    packageSlug: formData.packageSlug || formData.package_slug || null,
    budgetRange: formData.budgetRange || formData.budget_range || '',
    message: String(formData.message || '').trim(),
    source:
      formData.source ||
      (typeof window !== 'undefined' ? window.location.pathname : 'website'),
    utm_source: formData.utm_source || null,
    utm_medium: formData.utm_medium || null,
    utm_campaign: formData.utm_campaign || null,
    consent: formData.consent !== false,
  };

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const contentType = response.headers.get('content-type') || '';
    const result = contentType.includes('application/json')
      ? await response.json()
      : { success: response.ok };

    if (!response.ok || result.success === false) {
      return {
        success: false,
        error: result.error || `Request failed with status ${response.status}`,
      };
    }

    return {
      success: true,
      referenceNo: result.referenceNo || null,
      databaseSaved: Boolean(result.databaseSaved),
      emailSent: Boolean(result.emailSent),
      emailError: result.emailError || null,
      mode: result.mode || 'server',
      message: result.message || 'Your inquiry has been submitted successfully.',
      data: result.data || payload,
    };
  } catch (err) {
    return {
      success: false,
      error: err?.message || 'Unable to reach inquiry server. Please use WhatsApp or email directly.',
    };
  }
}

// ----------------------------------------------------------------------------
// ADMIN CRM HELPERS (Persistent PostgreSQL via Supabase RLS)
// ----------------------------------------------------------------------------
export async function getLeads() {
  if (!isSupabaseConfigured) {
    return { success: false, data: [], error: NOT_CONFIGURED_ERROR };
  }
  const { data, error } = await supabase
    .from('leads')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) return { success: false, data: [], error: error.message };
  return { success: true, data: data || [], error: null };
}

export async function updateLead(id, updates) {
  if (!isSupabaseConfigured) return { success: false, error: NOT_CONFIGURED_ERROR };
  const { data, error } = await supabase
    .from('leads')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();
  if (error) return { success: false, error: error.message };
  return { success: true, data };
}

export async function deleteLead(id) {
  if (!isSupabaseConfigured) return { success: false, error: NOT_CONFIGURED_ERROR };
  // Soft-archive preferred; explicit permanent delete for admins
  const { error } = await supabase.from('leads').delete().eq('id', id);
  if (error) return { success: false, error: error.message };
  return { success: true };
}

// ----------------------------------------------------------------------------
// CONTROLLED LEGACY localStorage LEAD IMPORT (One-time migration tool)
// Reads legacy `certwinx_leads` ONLY for explicit admin import & deduplication
// ----------------------------------------------------------------------------
const LEGACY_LEADS_KEY = 'certwinx_leads';

export function readLegacyLocalLeads() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(LEGACY_LEADS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function importLegacyLeadsToServer() {
  if (!isSupabaseConfigured) {
    return { success: false, imported: 0, skipped: 0, error: NOT_CONFIGURED_ERROR };
  }
  const localLeads = readLegacyLocalLeads();
  if (!localLeads.length) {
    return { success: true, imported: 0, skipped: 0, message: 'No legacy localStorage leads found.' };
  }

  const { data: existing } = await supabase.from('leads').select('email, phone, name');
  const existingKeys = new Set(
    (existing || []).map((e) => `${(e.email || '').toLowerCase()}|${(e.phone || '').replace(/\D/g, '')}`)
  );

  let imported = 0;
  let skipped = 0;
  const rowsToInsert = [];

  for (const item of localLeads) {
    const phone = String(item.phone || item.mobile || '').trim();
    const email = String(item.email || '').trim().toLowerCase();
    const name = String(item.name || '').trim();
    if (!name || (!phone && !email)) {
      skipped++;
      continue;
    }
    const key = `${email}|${phone.replace(/\D/g, '')}`;
    if (existingKeys.has(key)) {
      skipped++;
      continue;
    }
    existingKeys.add(key);
    rowsToInsert.push({
      reference_no: `CWX-MIG-${Date.now().toString().slice(-6)}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
      name,
      email: email || null,
      phone: phone || null,
      company: item.company || null,
      city: item.city || null,
      service: item.service || 'Legacy Import',
      message: item.message || '',
      source: 'legacy_localstorage_import',
      consent_given: false,
      status: 'new',
    });
  }

  if (rowsToInsert.length) {
    const { error } = await supabase.from('leads').insert(rowsToInsert);
    if (error) return { success: false, imported: 0, skipped, error: error.message };
    imported = rowsToInsert.length;
  }

  return { success: true, imported, skipped };
}

export default supabase;
