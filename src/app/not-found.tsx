import Link from "next/link";
import React from "react";

const NotFound = () => {
  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-lg rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm sm:p-12">
        {/* ছোট ব্যাজ */}
        <span className="inline-block rounded-full bg-red-50 px-4 py-1 text-xs font-bold tracking-wider text-red-600">
          এরর ৪০৪
        </span>

        {/* বড় 404 লেখা */}
        <h1 className="mt-4 text-7xl font-extrabold tracking-tight text-red-600 sm:text-8xl">
          404
        </h1>

        {/* শিরোনাম */}
        <h2 className="mt-4 text-2xl font-bold text-gray-900 sm:text-3xl">
          দুঃখিত, পাতাটি পাওয়া যায়নি
        </h2>

        {/* বিবরণ */}
        <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
          আপনি যে খবর বা পেজটি খুঁজছেন, সেটি হয়তো সরিয়ে নেওয়া হয়েছে, নাম
          পরিবর্তন করা হয়েছে অথবা বর্তমানে পাওয়া যাচ্ছে না।
        </p>

        {/* বাটনসমূহ */}
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-xl bg-red-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            প্রচ্ছদে ফিরে যান
          </Link>

          <Link
            href="/#latest"
            className="inline-flex items-center justify-center rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
          >
            সর্বশেষ খবর দেখুন
          </Link>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
