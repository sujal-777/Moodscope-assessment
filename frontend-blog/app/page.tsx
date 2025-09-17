"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { saveAuth } from "@/lib/auth";

export default function AuthPage() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const path = mode === "signup" ? "/user/signup" : "/user/login";
      const body =
        mode === "signup" ? { name, email, password } : { email, password };
      const data = await api<any>(path, {
        method: "POST",
        body: JSON.stringify(body),
      });
      // expecting { user, token? }
      const user = data?.user || data?.existingUser || data?.data?.user || null;

      if (!user) {
        throw new Error(data?.message || "Invalid login response");
      }

      saveAuth({ user, token: data?.token });
      router.push("/blog");
      saveAuth(data);
      router.push("/blog");
    } catch (err: any) {
      setError(err?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-2xl border border-neutral-700 bg-neutral-800/50 p-6 shadow-xl">
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setMode("login")}
            className={`flex-1 rounded-xl border px-4 py-2 transition ${
              mode === "login" ? "bg-white text-black" : "border-neutral-600"
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setMode("signup")}
            className={`flex-1 rounded-xl border px-4 py-2 transition ${
              mode === "signup" ? "bg-white text-black" : "border-neutral-600"
            }`}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          {mode === "signup" && (
            <div>
              <label className="mb-1 block text-sm text-neutral-300">
                Name
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-neutral-600 bg-neutral-900 px-3 py-2 outline-none focus:ring-2 focus:ring-white"
                placeholder="Your name"
                required
              />
            </div>
          )}
          <div>
            <label className="mb-1 block text-sm text-neutral-300">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-neutral-600 bg-neutral-900 px-3 py-2 outline-none focus:ring-2 focus:ring-white"
              placeholder="you@example.com"
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-neutral-300">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-neutral-600 bg-neutral-900 px-3 py-2 outline-none focus:ring-2 focus:ring-white"
              placeholder="••••••••"
              required
            />
          </div>

          {error && <p className="text-sm text-red-400">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-white px-4 py-2 font-medium text-black transition hover:opacity-90 disabled:opacity-70"
          >
            {loading
              ? "Please wait…"
              : mode === "signup"
              ? "Create account"
              : "Log in"}
          </button>
        </form>
      </div>
    </main>
  );
}
