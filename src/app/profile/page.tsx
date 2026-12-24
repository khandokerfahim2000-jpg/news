"use client";

import { authClient } from "@/lib/auth-client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

const Page = () => {
  const {
    data: session,
    error: sessionError,
    isPending,
  } = authClient.useSession();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  if (sessionError) {
    console.error("Session error:", sessionError);
  }

  const user = session?.user;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage(null);

    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") || "").trim();
    const image = String(form.get("image") || "").trim();

    setLoading(true);
    try {
      const { error } = await authClient.updateUser({
        name: name || user?.name || "",
        image: image || undefined,
      });

      if (error) {
        setMessage(error.message || "Update failed");
        return;
      }

      setMessage("Profile updated!");
      router.refresh();
    } finally {
      setLoading(false);
    }
  };

  if (isPending) {
    return (
      <div className="p-6 text-center text-sm text-slate-500">Loading...</div>
    );
  }

  return (
    <div className="flex flex-col items-center">
      {user?.image && (
        <Image
          src={user.image}
          alt={user.name || "user image"}
          height={64}
          width={64}
          unoptimized
          className="mt-2 rounded-full object-cover"
        />
      )}
      <h2 className="mt-2 text-2xl font-bold">{user?.name}</h2>
      <p className="text-sm text-slate-500">{user?.email}</p>

      <form onSubmit={handleSubmit} className="mt-4 w-full max-w-sm space-y-4">
        <div className="form-control">
          <label className="label py-1">
            <span className="label-text font-medium">Name</span>
          </label>
          <input
            type="text"
            name="name"
            defaultValue={user?.name ?? ""}
            className="input input-bordered w-full focus:input-primary"
            placeholder="Your name"
            required
          />
        </div>

        <div className="form-control">
          <label className="label py-1">
            <span className="label-text font-medium">Image URL</span>
          </label>
          <input
            type="url"
            name="image"
            defaultValue={user?.image ?? ""}
            className="input input-bordered w-full focus:input-primary"
            placeholder="https://example.com/avatar.jpg"
          />
        </div>

        {message && <p className="text-sm text-slate-600">{message}</p>}

        <button
          className="btn btn-neutral mt-2 w-full rounded-xl"
          type="submit"
          disabled={loading}
        >
          {loading ? "Updating..." : "Update"}
        </button>
      </form>
    </div>
  );
};

export default Page;
