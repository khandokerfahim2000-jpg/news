"use client";

import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const SignInPage = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    const { data, error } = await authClient.signIn.email({
      email,
      password,
      callbackURL: "/",
    });

    setLoading(false);

    if (error) {
      setErrorMsg(
        error.message || "Sign in failed. Please check your credentials.",
      );
      return;
    }

    if (data) {
      router.push("/");
      router.refresh();
    }
  };

  const handleSocialSignIn = async (provider) => {
    setErrorMsg("");
    await authClient.signIn.social({
      provider,
      callbackURL: "/",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-base-200 via-base-100 to-base-300 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-base-content">
            Welcome back
          </h1>
          <p className="mt-2 text-sm text-base-content/70">
            Sign in to your account to continue with all features.
          </p>
        </div>

        {/* Card */}
        <div className="card bg-base-100 border border-base-200 shadow-xl rounded-2xl">
          <div className="card-body p-6 sm:p-8">
            {errorMsg && (
              <div
                role="alert"
                className="alert alert-error text-sm py-2.5 mb-4"
              >
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="form-control">
                <label className="label py-1">
                  <span className="label-text font-medium">Email address</span>
                </label>
                <input
                  type="email"
                  className="input input-bordered w-full focus:input-primary"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-control">
                <div className="flex items-center justify-between py-1">
                  <label className="label p-0">
                    <span className="label-text font-medium">Password</span>
                  </label>
                  <Link
                    href="/forgot-password"
                    className="text-xs link link-hover text-primary"
                  >
                    Forgot password?
                  </Link>
                </div>
                <input
                  type="password"
                  className="input input-bordered w-full focus:input-primary"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <button
                className="btn btn-neutral w-full mt-2 rounded-xl"
                type="submit"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="loading loading-spinner loading-sm" />
                    Signing in...
                  </>
                ) : (
                  "Sign In"
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="divider text-xs text-base-content/50 my-6">
              OR CONTINUE WITH
            </div>

            {/* Social Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleSocialSignIn("google")}
                className="btn btn-outline border-base-300 hover:bg-base-500 hover:border-base-300 text-base-content rounded-xl gap-2"
              >
                <Image
                  src="/google.png"
                  alt="Google logo"
                  width={20}
                  height={20}
                  className="object-contain "
                />
                <span>Google</span>
              </button>

              <button
                type="button"
                onClick={() => handleSocialSignIn("github")}
                className="btn btn-outline border-base-300 hover:bg-base-500 hover:border-base-300 text-base-content rounded-xl gap-2"
              >
                <Image
                  src="/github-logo.png"
                  alt="GitHub logo"
                  width={20}
                  height={20}
                  className="object-contain dark:invert"
                />
                <span>GitHub</span>
              </button>
            </div>

            {/* Sign up link */}
            <p className="mt-6 text-center text-sm text-base-content/70">
              Don&apos;t have an account?{" "}
              <Link href="/sign-up" className="link link-primary font-semibold">
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignInPage;
