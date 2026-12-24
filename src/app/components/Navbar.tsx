import Image from "next/image";
import Link from "next/link";
import React from "react";
import UserInfo from "./UserInfo";

interface INav {
  id?: string | number;
  slug: string;
  title: string;
  topicId?: string | null;
  scrapable?: boolean;
}

const Navbar = async () => {
  let navItems: INav[] = [];

  try {
    // Fetch navigation categories from the API
    const res = await fetch("https://news-api-v2.vercel.app/api/categories");

    if (res.ok) {
      const data = await res.json();

      // Skip the first item and filter out non-scrapable items like "সর্বাধিক পঠিত"
      navItems = Array.isArray(data?.data)
        ? data.data.slice(1).filter((item: INav) => item.scrapable !== false)
        : [];
    }
  } catch (error) {
    console.error("Error fetching categories:", error);
  }

  // Format current date and time in Bengali locale
  const time = new Date().toLocaleString("bn-BD", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  return (
    <header className="w-full border-b border-slate-200 bg-white">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col gap-4 md:grid md:grid-cols-3 md:items-center">
          {/* Left spacer on desktop to keep logo centered */}
          <div className="hidden md:block" />

          {/* Brand Logo, Title & Date/Time */}
          <div className="flex items-center justify-center gap-3 text-left">
            <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-slate-200 sm:h-12 sm:w-12">
              <Image
                src="/logo.webp"
                alt="Bangla News 24 Logo"
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>

            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                Bangla News 24
              </h1>
              <p
                suppressHydrationWarning
                className="text-xs text-slate-500 sm:text-sm"
              >
                {time}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <UserInfo></UserInfo>
        </div>
      </div>

      {/* Category Navigation */}
      {navItems.length > 0 && (
        <nav
          aria-label="Category Navigation"
          className="container mx-auto flex flex-wrap items-center justify-center gap-2 px-4 pb-4"
        >
          {navItems.map((item, index) => {
            // Normalize slug so there are no leading or trailing slashes
            const cleanSlug = item.slug?.replace(/^\/+|\/+$/g, "") ?? "";
            if (!cleanSlug) return null;

            return (
              <Link
                key={item.id ?? item.topicId ?? `${cleanSlug}-${index}`}
                href={`/Category/${cleanSlug}`}
                className="rounded-lg bg-slate-100 px-3.5 py-1.5 text-sm font-medium text-slate-800 transition hover:bg-slate-200"
              >
                {item.title}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
};

export default Navbar;
