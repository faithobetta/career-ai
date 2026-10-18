
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function AccountPage() {
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isSendingReset, setIsSendingReset] = useState(false);
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const supabase = createClient();
    let isActive = true;

    async function loadAccount() {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (!isActive) return;

      if (authError || !user) {
        router.replace("/login");
        return;
      }

      setEmail(user.email ?? "");

      const metadataName =
        typeof user.user_metadata?.full_name === "string"
          ? user.user_metadata.full_name.trim()
          : "";

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("full_name")
        .eq("id", user.id)
        .maybeSingle();

      if (!isActive) return;

      if (profileError) {
        setErrorMessage(
          "We couldn't load your profile. Please refresh the page."
        );
      }

      setFullName(
        typeof profile?.full_name === "string"
          ? profile.full_name
          : metadataName
      );

      setIsLoading(false);
    }

    void loadAccount();

    return () => {
      isActive = false;
    };
  }, [router]);

  async function handleSave(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setErrorMessage("");

    const trimmedName = fullName.trim();

    if (!trimmedName) {
      setErrorMessage("Please enter your full name.");
      return;
    }

    setIsSaving(true);

    try {
      const supabase = createClient();

      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user) {
        router.replace("/login");
        return;
      }

      const { error: updateError } = await supabase
        .from("profiles")
        .upsert(
          {
            id: user.id,
            full_name: trimmedName,
            updated_at: new Date().toISOString(),
          },
          { onConflict: "id" }
        );

      if (updateError) {
        throw updateError;
      }

      const { error: metadataError } = await supabase.auth.updateUser({
        data: { full_name: trimmedName },
      });

      if (metadataError) {
        setMessage(
          "Your profile name was saved, but the account display name could not be synchronised."
        );
      } else {
        setMessage("Your name has been updated successfully.");
      }

      setFullName(trimmedName);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "We couldn't save your changes. Please try again."
      );
    } finally {
      setIsSaving(false);
    }
  }

  async function handlePasswordReset() {
    setMessage("");
    setErrorMessage("");

    if (!email) {
      setErrorMessage(
        "We couldn't find an email address for your account."
      );
      return;
    }

    setIsSendingReset(true);

    try {
      const supabase = createClient();

      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });

      if (error) {
        throw error;
      }

      setMessage(
        "If the request was accepted, a password-reset email will be sent to your registered email address. Check your inbox and spam folder."
      );
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "We couldn't request a password reset. Please try again."
      );
    } finally {
      setIsSendingReset(false);
    }
  }

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
        <p className="text-slate-600">Loading your account...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/dashboard"
          className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
        >
          ← Back to dashboard
        </Link>

        <div className="mt-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            Account settings
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            My Account
          </h1>

          <p className="mt-3 text-slate-600">
            Manage your profile information and account security.
          </p>
        </div>

        {message && (
          <div
            role="status"
            className="mt-6 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800"
          >
            {message}
          </div>
        )}

        {errorMessage && (
          <div
            role="alert"
            className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            {errorMessage}
          </div>
        )}

        <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold text-slate-950">
            Personal information
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            Enter your name as you want it to appear throughout CareerAI.
          </p>

          <form onSubmit={handleSave} className="mt-6 space-y-6">
            <div>
              <label
                htmlFor="fullName"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Full name
              </label>

              <input
                id="fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                required
                maxLength={120}
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                placeholder="Enter your first name and surname"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Email address
              </label>

              <input
                id="email"
                name="email"
                type="email"
                value={email}
                readOnly
                className="w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 text-slate-600"
              />

              <p className="mt-2 text-xs text-slate-500">
                Your registered email address is displayed here and cannot be
                edited on this page.
              </p>
            </div>

            <button
              type="submit"
              disabled={isSaving}
              className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSaving ? "Saving changes..." : "Save changes"}
            </button>
          </form>
        </section>

        <section className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold text-slate-950">
            Account security
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            Request an email from Supabase to reset your account password.
          </p>

          <button
            type="button"
            onClick={handlePasswordReset}
            disabled={isSendingReset || !email}
            className="mt-5 rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSendingReset
              ? "Sending request..."
              : "Send password-reset email"}
          </button>
        </section>
      </div>
    </main>
  );
}
