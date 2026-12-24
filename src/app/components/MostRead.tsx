import React from "react";
import Link from "next/link";
interface IMostReadItem {
  id?: string | number;
  title: string;
  category?: string;
}

interface IMostReadResponse {
  data?: IMostReadItem[];
}

const MostRead = async () => {
  const res = await fetch("https://news-api-v2.vercel.app/api/news/most-read", {
    cache: "no-store",
    
  });

  if (!res.ok) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
        সর্বাধিক পঠিত নিউজ লোড করা যায়নি।
      </div>
    );
  }

  const data: IMostReadResponse = await res.json();
  const mostReadList = Array.isArray(data?.data) ? data.data : [];
console.log("mostRead", mostReadList)
  return (
    <aside className="rounded-xl border border-gray-200 bg-white p-5 shadow-xs">
      <div className="mb-4 flex items-center justify-between border-b border-gray-200 pb-3">
        <h2 className="text-lg font-bold text-red-600">সর্বাধিক পঠিত</h2>
        <span className="rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-medium text-red-600">
          জনপ্রিয়
        </span>
      </div>
      
        <div className="divide-y divide-gray-100">
        {mostReadList.map((singleData, ind) => (
      <div key={singleData.id || ind}>
        <Link href={`/news/${singleData.id}`}>
            <div
            
            className="group flex items-start gap-3.5 py-3 first:pt-0 last:pb-0"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-600 text-sm font-bold text-white">
              {ind + 1}
            </span>

            <div className="min-w-0 flex-1">
              {singleData.category && (
                <p className="mb-0.5 text-[11px] font-semibold uppercase tracking-wide text-red-500">
                  {singleData.category}
                </p>
              )}
              <h3 className="text-sm font-semibold leading-snug text-gray-800 transition-colors group-hover:text-red-600">
                {singleData.title}
              </h3>
            </div>
          </div>
        </Link>

      </div>
        ))}
      </div>
      

    
    </aside>
  );
};

export default MostRead;
