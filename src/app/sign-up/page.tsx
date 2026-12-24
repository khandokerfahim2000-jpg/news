"use client";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Image from "next/image";

const SignUpPage = () => {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { data, error } = await authClient.signUp.email({
      email,
      password,
      name,
      image,
      callbackURL: "/",
    });
    console.log("sign up data:", data);
    console.log("sign up error:", error);
    setLoading(false);
    if (error) {
      alert(error.message || "Sign up failed");
      return;
    }
    if (data) {
      router.push("/");
    }
  };
  const handleGoogleSignIn = async () => {
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: "/",
    });
    if (error) {
      alert(error.message || "google sing in failed");
    }
  };
  const handleGithubSignIn = async () => {
    const { error } = await authClient.signIn.social({
      provider: "github",
      callbackURL: "/",
    });
    if (error) {
      alert(error.message || "google sing in failed");
    }
  };

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">Sign up now!</h1>
          <p className="py-6">
            Create your account to get started with all features.
          </p>
        </div>

        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <fieldset className="fieldset">
                <label className="label">Full Name</label>
                <input
                  type="text"
                  className="input w-full"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />

                <label className="label">Email</label>
                <input
                  type="email"
                  className="input w-full"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />

                <label className="label">Password</label>
                <input
                  type="password"
                  className="input w-full"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />

                <label className="label">Image URL</label>
                <input
                  type="url"
                  className="input w-full"
                  placeholder="https://example.com/photo.jpg"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                />

                <button
                  className="btn btn-neutral mt-4 w-full"
                  type="submit"
                  disabled={loading}
                >
                  {loading ? "Signing Up..." : "Sign Up"}
                </button>
              </fieldset>
            </form>

            {/* OR Divider */}
            <div className="divider my-3 text-xs opacity-60">
              OR CONTINUE WITH
            </div>

            {/* Social Login Buttons */}
            <div className="flex flex-col gap-3 ">
              <button
                onClick={handleGoogleSignIn}
                type="button"
                className="btn btn-outline w-full gap-3 border-base-300 hover:bg-base-500 hover:text-base-content transition-all"
              >
                <Image
                  src="/google.png"
                  alt="Google logo"
                  width={20}
                  height={20}
                  className="object-contain"
                />
                <span>Continue with Google</span>
              </button>

              <button
                type="button"
                className="btn btn-outline w-full gap-3 border-base-300 hover:bg-base-500 hover:text-base-content transition-all"
                onClick={handleGithubSignIn}
              >
                <Image
                  src="/github-logo.png"
                  alt="GitHub logo"
                  width={20}
                  height={20}
                  className="object-contain"
                />
                <span>Continue with GitHub</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
