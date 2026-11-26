"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase, isSupabaseConfigured } from "@/lib/supabaseClient";
import { getRoleSlug, getRoleDisplayName } from "@/lib/roleUtils";
import { Lock, Mail, Eye, EyeOff, ShieldCheck, ArrowLeft } from "lucide-react";
import { CLIENT } from "@/config/client";
import { consumeLogoutNotice, describeLogoutReason, clearAuthTrail } from "@/lib/authRecovery";

export default function UnifiedStaffLoginPage() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [checkingSession, setCheckingSession] = useState(true);
  const [redirectingTo, setRedirectingTo] = useState<string | null>(null);
  const [signedOutNotice, setSignedOutNotice] = useState<string | null>(null);
  const [signedOutDetail, setSignedOutDetail] = useState<string | null>(null);

  // Why the admin shell last sent this person here without a Logout click (RISK-117), shown once.
  useEffect(() => {
    const notice = consumeLogoutNotice(CLIENT.storagePrefix);
    if (notice) {
      setSignedOutNotice(describeLogoutReason(notice.reason));
      setSignedOutDetail(notice.detail ?? null);
    }
    clearAuthTrail(CLIENT.storagePrefix);
  }, []);

  // Check if staff member already has an active authenticated session
  useEffect(() => {
    let isMounted = true;

    async function checkExistingSession() {
      if (!isSupabaseConfigured && !process.env.NEXT_PUBLIC_SUPABASE_URL) {
        if (isMounted) setCheckingSession(false);
        return;
      }
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.access_token) {
          const res = await fetch("/api/auth/me", {
            headers: { Authorization: `Bearer ${session.access_token}` },
          });

          if (res.ok) {
            const authData = await res.json();
            if (authData.role && isMounted) {
              const roleSlug = getRoleSlug(authData.role, authData.workspace);
              const targetPath = roleSlug === "admin" ? "/admin" : `/${roleSlug}`;
              setRedirectingTo(getRoleDisplayName(authData.role, authData.workspace));
              if (typeof window !== "undefined") {
                sessionStorage.setItem(`${CLIENT.storagePrefix}_admin_session_active`, "true");
              }
              router.replace(targetPath);
              return;
            }
          }
        }
      } catch (err) {
        console.error("Session verification error:", err);
      } finally {
        if (isMounted) setCheckingSession(false);
      }
    }

    checkExistingSession();

    return () => {
      isMounted = false;
    };
  }, [router]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!identifier.trim() || !password) {
      setError("Please enter your Email / Employee ID and password.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      let emailToSign = identifier.trim();

      // If user typed Employee ID instead of Email (e.g. REV-1001)
      if (!emailToSign.includes("@")) {
        try {
          const res = await fetch(`/api/auth/employee-email?id=${encodeURIComponent(emailToSign)}`);
          if (res.ok) {
            const data = await res.json();
            if (data.email) {
              emailToSign = data.email;
            } else {
              setError("Employee ID not found. Please verify your ID or enter your clinic email.");
              setLoading(false);
              return;
            }
          } else {
            setError("Employee ID not found. Please verify your ID or enter your clinic email.");
            setLoading(false);
            return;
          }
        } catch (err) {
          setError("Failed to look up Employee ID. Please enter your full email address.");
          setLoading(false);
          return;
        }
      }

      // Customer account guard
      try {
        const checkRes = await fetch(`/api/customers?email=${encodeURIComponent(emailToSign)}`);
        if (checkRes.ok) {
          const customer = await checkRes.json();
          if (customer) {
            setError("This email belongs to a patient account and cannot be used for clinic staff access.");
            setLoading(false);
            return;
          }
        }
      } catch (err) {
        console.error("Customer verification check error:", err);
      }

      if (!isSupabaseConfigured && !process.env.NEXT_PUBLIC_SUPABASE_URL) {
        setError("Missing Supabase configuration. Please configure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in your Vercel Environment Variables.");
        setLoading(false);
        return;
      }

      // Authenticate with Supabase
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email: emailToSign,
        password: password,
      });

      if (authError || !data.session) {
        // DEC-117: an inactive account is banned in Supabase Auth, which answers "User is banned".
        setError(
          /ban/i.test(authError?.message || "")
            ? "This account is inactive. Contact an administrator to get access back."
            : authError?.message || "Invalid credentials. Please verify your email/ID and password."
        );
        setLoading(false);
        return;
      }

      if (typeof window !== "undefined") {
        sessionStorage.setItem(`${CLIENT.storagePrefix}_admin_session_active`, "true");
      }

      // Inspect role via /api/auth/me and redirect to corresponding portal
      const meRes = await fetch("/api/auth/me", {
        headers: { Authorization: `Bearer ${data.session.access_token}` },
      });

      if (meRes.ok) {
        const authData = await meRes.json();
        const roleSlug = getRoleSlug(authData.role, authData.workspace);
        const targetPath = roleSlug === "admin" ? "/admin" : `/${roleSlug}`;
        setRedirectingTo(getRoleDisplayName(authData.role, authData.workspace));
        router.replace(targetPath);
      } else {
        const errData = await meRes.json().catch(() => ({}));
        setError(errData.error || "No active staff role assigned to this account.");
        setLoading(false);
      }
    } catch (err: any) {
      const rawMsg = err?.message || "";
      if (/failed to fetch/i.test(rawMsg)) {
        setError("Cannot connect to Supabase database. Your Supabase project may be paused due to inactivity. Please go to supabase.com/dashboard and click 'Restore project'.");
      } else {
        setError(rawMsg || "An unexpected error occurred. Please try again.");
      }
      setLoading(false);
    }
  }

  if (checkingSession) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] px-4">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 rounded-full border-4 border-[var(--cr-accent)] border-t-transparent animate-spin" />
          <p className="text-sm font-semibold tracking-wider text-[var(--cr-primary)]">
            {redirectingTo ? `Redirecting to ${redirectingTo} workspace...` : "Verifying staff session..."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#F8FAFC] text-[var(--cr-dark)] py-6 px-6 sm:px-10 lg:px-12">
      {/* Top Bar */}
      <header className="w-full flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--color-brand-secondary)] hover:text-[var(--cr-dark)] transition-colors py-2 px-3.5 rounded-xl hover:bg-white/60 shadow-2xs border border-transparent hover:border-[#E2E8F0]"
        >
          <ArrowLeft size={16} />
          <span>Return to Website</span>
        </Link>
        <div className="flex items-center gap-2 text-xs font-semibold text-[#8FA3B8] py-2 px-3.5">
          <ShieldCheck size={16} className="text-[var(--cr-accent)]" />
          <span>Secure Staff Portal</span>
        </div>
      </header>

      {/* Main Form Container */}
      <div className="max-w-md w-full mx-auto my-auto py-6">
        <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-[28px] p-8 shadow-[0_20px_60px_rgba(20,43,74,0.08)]">
          {/* Logo & Header */}
          <div className="flex flex-col items-center text-center mb-8">
            <div className="h-16 w-16 rounded-2xl bg-[var(--cr-primary)] p-3 shadow-md flex items-center justify-center mb-4 ring-1 ring-white/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={CLIENT.logoPath}
                alt={`${CLIENT.nameShort} Clinic`}
                className="w-full h-full object-contain brightness-0 invert"
              />
            </div>
            <span className="text-[11px] uppercase tracking-[0.25em] font-bold text-[#8FA3B8]">
              {CLIENT.name}
            </span>
            <h1 className="text-2xl font-serif font-bold text-[var(--cr-dark)] mt-1">
              Staff &amp; Doctors Portal
            </h1>
            <p className="text-xs text-[#64748B] mt-1.5 max-w-xs">
              Unified login for Doctors, Receptionists, HR, and System Administrators.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4" noValidate>
            <div>
              <label className="block text-xs uppercase tracking-wider font-bold text-[var(--color-brand-secondary)] mb-1.5">
                Email Address or Employee ID
              </label>
              <div className="relative flex items-center">
                <input
                  type="text"
                  required
                  autoFocus
                  placeholder="e.g. dr.name@clc-sys.com or REV-1001"
                  value={identifier}
                  onChange={(e) => {
                    setIdentifier(e.target.value);
                    if (error) setError("");
                  }}
                  className="w-full rounded-2xl border border-[#E2E8F0] bg-white pl-11 pr-4 py-3.5 text-sm font-medium text-[var(--cr-dark)] placeholder-[#8FA3B8] shadow-2xs outline-none transition focus:border-[var(--cr-primary)] focus:ring-2 focus:ring-[var(--cr-primary)]/15"
                />
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[var(--color-brand-secondary)] z-10">
                  <Mail size={18} />
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs uppercase tracking-wider font-bold text-[var(--color-brand-secondary)]">
                  Password
                </label>
              </div>
              <div className="relative flex items-center">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="Enter your account password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError("");
                  }}
                  className="w-full rounded-2xl border border-[#E2E8F0] bg-white pl-11 pr-11 py-3.5 text-sm font-medium text-[var(--cr-dark)] placeholder-[#8FA3B8] shadow-2xs outline-none transition focus:border-[var(--cr-primary)] focus:ring-2 focus:ring-[var(--cr-primary)]/15"
                />
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[var(--color-brand-secondary)] z-10">
                  <Lock size={18} />
                </div>
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#8FA3B8] hover:text-[var(--cr-dark)] cursor-pointer z-10"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {signedOutNotice && !error && (
              <div role="status" className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-xl p-3 leading-relaxed">
                {signedOutNotice}
                {signedOutDetail && (
                  <pre data-testid="signed-out-detail" className="mt-2 whitespace-pre-wrap break-words font-mono text-[10px] leading-snug text-amber-900/80 select-text">{signedOutDetail}</pre>
                )}
              </div>
            )}

            {error && (
              <div className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl p-3 flex items-start gap-2 animate-shake">
                <span className="text-sm">⚠️</span>
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[var(--cr-primary)] py-3.5 text-sm font-bold text-[#FFFFFF] shadow hover:bg-[#142B4A] transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2 cursor-pointer"
            >
              {loading ? (
                <>
                  <div className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                  <span>Signing in &amp; Routing...</span>
                </>
              ) : (
                <>
                  <ShieldCheck size={16} />
                  <span>Sign In to Workspace</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-6xl w-full mx-auto text-center text-xs text-[#8FA3B8] py-2">
        &copy; {new Date().getFullYear()} {CLIENT.name}. All rights reserved. Confidential staff portal.
      </div>
    </div>
  );
}
