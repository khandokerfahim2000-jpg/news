import Link from "next/link";
import React from "react";
import Image from "next/image";
import MostRead from "./MostRead";
import NewsCard, { INewsArticle } from "./NewsCard";

interface ISection {
  curationId?: string | number;
  title?: string;
  articles?: INewsArticle[];
}

interface ISectionsResponse {
  data?: ISection[];
}

const MainNews = async () => {


  const res = await fetch("https://news-api-v2.vercel.app/api/news/sections");

  if (!res.ok) {
    return (
      <div className="container mx-auto mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-600">
        খবর লোড করা যায়নি। পরে আবার চেষ্টা করুন।
      </div>
    );
  }

  const data: ISectionsResponse = await res.json();
  const sections = Array.isArray(data?.data) ? data.data : [];

  const mainSection = sections[0];
  const allMainNews: INewsArticle[] = mainSection?.articles?.slice(0, 6) ?? [];
  const oneNews = allMainNews[0];
  const listNews = allMainNews.slice(1);

  if (!oneNews) {
    return null;
  }

  const otherSections = sections.slice(1);

  return (
    <section className="container mx-auto mt-6 space-y-10 px-4">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
        <Link href={`/news/${oneNews.id}`}>
          <article className="group rounded-xl border border-gray-200 bg-white p-4 shadow-xs transition-shadow hover:shadow-md">
            {oneNews.imageUrl && (
              <div className="overflow-hidden rounded-lg bg-gray-100">
                <Image
                  src={oneNews.imageUrl}
                  alt={oneNews.title || "Main Image"}
                  height={500}
                  width={800}
                  className="h-56 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] sm:h-64"
                />
              </div>
            )}

            {oneNews.category && (
              <span className="mt-3 inline-block rounded bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-600">
                {oneNews.category}
              </span>
            )}

            <h2 className="mt-2 text-xl font-bold leading-snug text-gray-900 transition-colors group-hover:text-red-700 sm:text-2xl">
              {oneNews.title}
            </h2>

            {oneNews.description && (
              <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-gray-600">
                {oneNews.description}
              </p>
            )}
          </article>
        </Link>

        {/* ২য় ভাগ: লিস্ট আকারে অন্যান্য নিউজ */}
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
          <h3 className="mb-3 flex items-center gap-2 border-b border-gray-200 pb-2 text-base font-bold text-gray-900">
            <span className="h-4 w-1 rounded-full bg-red-600" />
            আরও সংবাদ
          </h3>

          <div className="divide-y divide-gray-100">
            {listNews.map((news, index) => (
              <div key={news.id ?? index}>
                <Link href={`/news/${news.id}`}>
                  <div className="group py-3 first:pt-1 last:pb-0">
                    {news.category && (
                      <p className="mb-1 text-xs font-semibold text-red-600">
                        {news.category}
                      </p>
                    )}
                    <h4 className="text-sm font-semibold leading-snug text-gray-800 transition-colors group-hover:text-red-600 sm:text-base">
                      {news.title}
                    </h4>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* ৩য় ভাগ: সর্বাধিক পঠিত */}
        <div>
          <MostRead />
        </div>
      </div>

      {/* অন্যান্য ক্যাটাগরি / সেকশনসমূহ */}
      <div className="space-y-10">
        {otherSections.map((section, sectionIndex) => (
          <div key={section.curationId ?? sectionIndex} className="space-y-4">
            <div className="flex items-center justify-between border-b-2 border-red-600 pb-2">
              <h2 className="text-lg font-bold text-gray-900 sm:text-xl">
                {section.title || "অন্যান্য খবর"}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {section.articles?.map((article, articleIndex) => (
                <NewsCard key={article.id ?? articleIndex} article={article} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MainNews;
