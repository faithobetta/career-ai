"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function SupabaseTestPage() {
  const [message, setMessage] = useState("Testing Supabase connection...");

  useEffect(() => {
    const testConnection = async () => {
      const { error } = await supabase.auth.getSession();

      if (error) {
        setMessage(`Connection error: ${error.message}`);
        return;
      }

      setMessage("Supabase is connected successfully!");
    };

    testConnection();
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <h1 className="text-2xl font-bold text-slate-950">
          Supabase Connection
        </h1>

        <p className="mt-4 text-slate-600">
          {message}
        </p>
      </div>
    </main>
  );
}