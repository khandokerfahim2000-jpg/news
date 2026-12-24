import Image from "next/image";
import React, { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";

interface ICategoryPageProps {
  params: Promise<{ CategoryId: string }>;
}

interface IArticle {
  id: string | number;
  title?: string;
  description?: string;
  imageUrl?: string;
  category?: string;
}

async function CategoryContent({ params }: ICategoryPageProps) {
  await connection();
  const { CategoryId } = await params;

  const response = await fetch(
    `https://news-api-v2.vercel.app/api/category/${CategoryId}`,
    { cache: "no-store" },
  );

  if (!response.ok) {
    return (
      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center text-red-700">
          এই ক্যাটাগরির খবর লোড করা যায়নি। পরে আবার চেষ্টা করুন।
        </div>
      </section>
    );
  }

  const result = await response.json();
  const articles: IArticle[] = Array.isArray(result?.data) ? result.data : [];

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      {/* Category Header */}
      <div className="mb-8 border-b pb-4">
        <h2 className="text-3xl font-bold text-gray-900 capitalize">
          {articles[0]?.category || decodeURIComponent(CategoryId)}
        </h2>
      </div>

      {/* Articles Grid */}
      {articles.length === 0 ? (
        <p className="rounded-xl border border-gray-200 bg-white p-6 text-center text-gray-600">
          এই ক্যাটাগরিতে কোনো খবর পাওয়া যায়নি।
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((item) => (
            <Link
              key={item.id}
              href={`/news/${item.id}`}
              className="block bg-white rounded-xl shadow-sm hover:shadow-md transition overflow-hidden border border-gray-100"
            >
              {/* Cards Image */}
              {item.imageUrl && (
                <div className="relative h-52 w-full bg-gray-100">
                  <Image
                    src={item.imageUrl}
                    alt={item.title || "News thumbnail"}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                    unoptimized
                  />
                </div>
              )}

              {/* Card Content */}
              <div className="p-5">
                {item.title && (
                  <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
                    {item.title}
                  </h3>
                )}
                {item.description && (
                  <p className="text-gray-600 text-sm line-clamp-3">
                    {item.description}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

const Categories = (props: ICategoryPageProps) => {
  return (
    <Suspense
      fallback={
        <section className="max-w-7xl mx-auto px-4 py-10">
          <div className="mb-8 h-9 w-48 animate-pulse rounded bg-gray-200" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-72 animate-pulse rounded-xl border border-gray-100 bg-gray-100"
              />
            ))}
          </div>
        </section>
      }
    >
      <CategoryContent {...props} />
    </Suspense>
  );
};

export default Categories;
