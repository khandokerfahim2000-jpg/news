import React from "react";

const Loading = () => {
  return (
    <main className="min-h-screen bg-gray-50 pb-12">
      {/* ব্রেকিং নিউজ / Marquee স্কেলেটন */}
      <div className="container mx-auto my-2 px-4">
        <div className="flex h-10 w-full animate-pulse overflow-hidden rounded-md bg-red-100">
          <div className="w-20 shrink-0 bg-red-300" />
          <div className="flex flex-1 items-center gap-6 px-4">
            <div className="h-3 w-48 rounded bg-red-200" />
            <div className="hidden h-3 w-64 rounded bg-red-200 sm:block" />
            <div className="hidden h-3 w-40 rounded bg-red-200 md:block" />
          </div>
        </div>
      </div>

      {/* মূল নিউজ সেকশন স্কেলেটন (৩ কলাম লেআউট) */}
      <section className="container mx-auto mt-6 space-y-10 px-4">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {/* ১ম কলাম: মেইন লিড নিউজ */}
          <div className="animate-pulse rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
            <div className="h-56 w-full rounded-lg bg-gray-200 sm:h-64" />
            <div className="mt-3 h-5 w-20 rounded bg-red-100" />
            <div className="mt-3 h-6 w-full rounded bg-gray-200" />
            <div className="mt-2 h-6 w-4/5 rounded bg-gray-200" />
            <div className="mt-3 space-y-2">
              <div className="h-3.5 w-full rounded bg-gray-100" />
              <div className="h-3.5 w-11/12 rounded bg-gray-100" />
              <div className="h-3.5 w-3/4 rounded bg-gray-100" />
            </div>
          </div>

          {/* ২য় কলাম: আরও সংবাদ লিস্ট */}
          <div className="animate-pulse rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
            <div className="mb-4 flex items-center gap-2 border-b border-gray-100 pb-2">
              <span className="h-4 w-1 rounded-full bg-red-300" />
              <div className="h-4 w-24 rounded bg-gray-200" />
            </div>

            <div className="divide-y divide-gray-100">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="space-y-2 py-3 first:pt-1 last:pb-0">
                  <div className="h-3 w-16 rounded bg-red-100" />
                  <div className="h-4 w-full rounded bg-gray-200" />
                  <div className="h-4 w-2/3 rounded bg-gray-200" />
                </div>
              ))}
            </div>
          </div>

          {/* ৩য় কলাম: সর্বাধিক পঠিত */}
          <div className="animate-pulse rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
            <div className="mb-4 flex items-center gap-2 border-b border-gray-100 pb-2">
              <span className="h-4 w-1 rounded-full bg-red-300" />
              <div className="h-4 w-28 rounded bg-gray-200" />
            </div>

            <div className="space-y-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="h-7 w-7 shrink-0 rounded-full bg-gray-200" />
                  <div className="flex-1 space-y-2 pt-1">
                    <div className="h-4 w-full rounded bg-gray-200" />
                    <div className="h-3.5 w-3/4 rounded bg-gray-100" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* নিচের অন্যান্য ক্যাটাগরি সেকশন */}
        <div className="space-y-4">
          <div className="flex items-center border-b-2 border-red-200 pb-2">
            <div className="h-6 w-36 animate-pulse rounded bg-gray-200" />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="animate-pulse rounded-xl border border-gray-200 bg-white p-4 shadow-xs"
              >
                <div className="h-44 w-full rounded-lg bg-gray-200" />
                <div className="mt-3 h-4 w-16 rounded bg-red-100" />
                <div className="mt-2 h-5 w-full rounded bg-gray-200" />
                <div className="mt-1.5 h-5 w-3/5 rounded bg-gray-200" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Loading;
