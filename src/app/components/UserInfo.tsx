"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

function getInitials(name?: string | null, email?: string | null) {
  const text = (name || email || "U").trim();
  const words = text.split(/\s+/);

  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return text.slice(0, 2).toUpperCase();
}

function isSafeImageUrl(url?: string | null) {
  if (!url) return false;
  if (url.startsWith("/")) return true;

  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export default function UserInfo() {
  const { data: session, isPending, error } = authClient.useSession();
  const [imgFailed, setImgFailed] = useState(false);
  const router = useRouter();

  if (isPending) {
    return <div className="h-9 w-28 animate-pulse rounded-lg bg-slate-200" />;
  }

  if (error) {
    console.error("Failed to fetch session:", error);
  }

  async function handleLogOut() {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/");
          router.refresh();
        },
      },
    });
  }

  if (!session?.user) {
    return (
      <div className="flex items-center justify-center gap-2 sm:gap-3 md:justify-end">
        <Link
          href="/sign-in"
          className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-100 sm:px-4 sm:text-sm"
        >
          সাইন ইন
        </Link>
        <Link
          href="/sign-up"
          className="rounded-lg bg-red-700 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-red-800 sm:px-4 sm:text-sm"
        >
          সাইন আপ
        </Link>
      </div>
    );
  }

  const user = session.user;
  // Fallback to initials if avatar URL is missing, invalid, or fails to load
  const showAvatarImage = Boolean(
    user.image && isSafeImageUrl(user.image) && !imgFailed,
  );
  const initials = getInitials(user.name, user.email);

  return (
    <div className="flex items-center justify-end gap-3 text-right">
      <div className="flex items-center gap-2.5">
        <Link
          href="/profile"
          title="প্রোফাইল দেখুন"
          className="shrink-0 rounded-full transition hover:opacity-85"
        >
          {showAvatarImage && user.image ? (
            <Image
              src={user.image}
              alt={user.name || "User avatar"}
              width={40}
              height={40}
              unoptimized
              onError={() => setImgFailed(true)}
              className="h-10 w-10 cursor-pointer rounded-full border border-slate-300 object-cover"
            />
          ) : (
            <div
              aria-label={user.name || "User avatar"}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-slate-800 text-sm font-bold text-white select-none"
            >
              {initials}
            </div>
          )}
        </Link>

        <h2 className="text-lg font-bold sm:text-2xl">
          {user.name || user.email}
        </h2>
      </div>

      <button
        type="button"
        onClick={handleLogOut}
        className="btn btn-primary btn-sm sm:btn-md"
      >
        Log Out
      </button>
    </div>
  );
}
