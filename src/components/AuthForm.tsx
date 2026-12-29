import React, { useState } from "react";
import { useAuth } from "../hooks/useAuth";

export default function AuthForm() {
  const { login, signup } = useAuth();
  const [isLogin, setIslogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      if (isLogin) {
        await login(email.trim(), password);
      } else {
        await signup(email.trim(), password);
      }
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  };
  const inputClass =
    "w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:bg-white focus:outline-none ";
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5"
      >
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900">
            {isLogin ? "Sign In" : "Create Account"}
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {isLogin
              ? "Welcome back to your Kanban board"
              : "Register to start managing your tasks."}
          </p>
        </div>
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Email
            </label>
            <input
              type="mail"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Password
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 chracters"
              className={inputClass}
            />
          </div>
        </div>
        {error && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-600">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-xl bg-slate-900 py-2.5 text-sm font-semibold text-white transition hober:bg-slate-800 disabled:opacity-60 cursor-pointer"
        >
          {submitting
            ? "Please wait..."
            : isLogin
              ? "Sign In"
              : "Create Account"}
        </button>
        <p className="text-center text-sm text-slate-600">
          {isLogin ? "Don't have an account" : "Already have an account"}
          <button
            type="button"
            onClick={() => {
              setIslogin(!isLogin);
              setError("");
            }}
            className="font-semibold text-slate-900 hover:underline cursor-pointer"
          >
            {isLogin ? "Sign up" : "Sign in"}
          </button>
        </p>
      </form>
    </div>
  );
}
