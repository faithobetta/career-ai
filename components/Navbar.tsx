
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [userName, setUserName] = useState("");
  const [authReady, setAuthReady] = useState(false);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  useEffect(() => {
    const supabase = createClient();
    let isActive = true;

    async function loadUser() {
      const {
        data: { user: currentUser },
      } = await supabase.auth.getUser();

      if (!isActive) return;

      setUser(currentUser);
      setUserName(
        typeof currentUser?.user_metadata?.full_name === "string"
          ? currentUser.user_metadata.full_name.trim()
          : ""
      );
      setAuthReady(true);
    }

    void loadUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!isActive) return;

      const currentUser = session?.user ?? null;

      setUser(currentUser);
      setUserName(
        typeof currentUser?.user_metadata?.full_name === "string"
          ? currentUser.user_metadata.full_name.trim()
          : ""
      );
      setAuthReady(true);
    });

    return () => {
      isActive = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!user) {
      setUserName("");
      return;
    }

    const supabase = createClient();
    let isActive = true;

    async function loadProfileName() {
      if (!user) return;
      
      const { data, error } = await supabase
        .from("profiles")
        .select("full_name")
        .eq("id", user.id)
        .maybeSingle();

      if (!isActive || error) return;

      if (typeof data?.full_name === "string" && data.full_name.trim()) {
        setUserName(data.full_name.trim());
      }
    }

    void loadProfileName();

    return () => {
      isActive = false;
    };
  }, [user]);

  const firstName = userName.trim().split(/\s+/)[0];
  const initials = firstName
    ? firstName.charAt(0).toUpperCase()
    : user?.email?.charAt(0).toUpperCase() || "U";

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <Link
          href="/"
          onClick={closeMenu}
          className="flex items-center gap-2"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 font-bold text-white shadow-sm">
            C
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-950">
            Career<span className="text-indigo-600">AI</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link href="/#features" className="text-sm font-semibold text-slate-700 transition hover:text-indigo-600">
            Features
          </Link>
          <Link href="/careers" className="text-sm font-semibold text-slate-700 transition hover:text-indigo-600">
            Careers
          </Link>
          <Link href="/dashboard" className="text-sm font-semibold text-slate-700 transition hover:text-indigo-600">
            Dashboard
          </Link>
          <Link href="/#how-it-works" className="text-sm font-semibold text-slate-700 transition hover:text-indigo-600">
            How it works
          </Link>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {authReady && user ? (
            <>
              <Link
                href="/account"
                className="flex items-center gap-2 rounded-full border border-slate-200 py-1.5 pl-1.5 pr-4 transition hover:bg-indigo-50"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
                  {initials}
                </span>
                <span className="max-w-36 truncate text-sm font-semibold text-slate-800">
                  {firstName || "My account"}
                </span>
              </Link>
            </>
          ) : authReady ? (
            <>
              <Link href="/login" className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">
                Log in
              </Link>
              <Link href="/signup" className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700">
                Sign up
              </Link>
            </>
          ) : (
            <div className="h-10 w-28 animate-pulse rounded-lg bg-slate-100" />
          )}
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 text-slate-800 transition hover:bg-slate-100 md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? (
            <span className="text-2xl leading-none">×</span>
          ) : (
            <span className="text-xl leading-none">☰</span>
          )}
        </button>
      </div>

      {isMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-6 py-5 md:hidden">
          <div className="flex flex-col gap-2">
            {authReady && user && (
              <Link
                href="/account"
                onClick={closeMenu}
                className="mb-2 flex items-center gap-3 rounded-xl bg-indigo-50 p-4"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">
                  {initials}
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-slate-500">
                    My Account
                  </span>
                  <span className="block truncate font-semibold text-slate-900">
                    {userName || user.email || "My account"}
                  </span>
                </span>
              </Link>
            )}

            <Link href="/#features" onClick={closeMenu} className="rounded-lg px-4 py-3 font-semibold text-slate-800 hover:bg-indigo-50 hover:text-indigo-600">
              Features
            </Link>
            <Link href="/careers" onClick={closeMenu} className="rounded-lg px-4 py-3 font-semibold text-slate-800 hover:bg-indigo-50 hover:text-indigo-600">
              Careers
            </Link>
            <Link href="/dashboard" onClick={closeMenu} className="rounded-lg px-4 py-3 font-semibold text-slate-800 hover:bg-indigo-50 hover:text-indigo-600">
              Dashboard
            </Link>
            <Link href="/#how-it-works" onClick={closeMenu} className="rounded-lg px-4 py-3 font-semibold text-slate-800 hover:bg-indigo-50 hover:text-indigo-600">
              How it works
            </Link>

            {authReady && !user && (
              <>
                <div className="my-2 border-t border-slate-200" />
                <Link href="/login" onClick={closeMenu} className="rounded-lg px-4 py-3 font-semibold text-slate-800 hover:bg-slate-100">
                  Log in
                </Link>
                <Link href="/signup" onClick={closeMenu} className="rounded-lg bg-indigo-600 px-4 py-3 font-semibold text-white hover:bg-indigo-700">
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
