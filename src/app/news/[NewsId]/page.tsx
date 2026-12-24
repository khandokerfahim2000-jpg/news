import React, { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";

interface IBodyBlock {
  id?: string | number;
  url?: string;
  alt?: string;
  caption?: string;
  text?: string;
}

interface IArticle {
  title?: string;
  imageUrl?: string;
  url?: string;
  image?: string;
  publishedAt?: string;
  date?: string;
  createdAt?: string;
  author?: string;
  sourceName?: string;
  source?: string;
  category?: string;
  section?: string;
  text?: string;
  body?: Array<string | IBodyBlock>;
}

interface IPageProps {
  params: Promise<{ NewsId: string }>;
}

async function ArticleContent({ params }: IPageProps) {
  await connection();
  const { NewsId } = await params;

  const res = await fetch(
    `https://news-api-v2.vercel.app/api/article/${NewsId}`,
    { cache: "no-store" },
  );
  

  if (!res.ok) {
    return (
      <main className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-8 text-center shadow-sm">
          <p className="text-xs font-semibold text-rose-600 uppercase tracking-wider">
            Request Failed
          </p>
          <h1 className="mt-2 text-xl font-bold text-slate-900">
            Unable to load article
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            A network or server issue prevented loading this story. Please try
            again later.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex items-center justify-center rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-800 transition"
          >
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  const data = await res.json();
  const mainData: IArticle | undefined = data?.data;

  if (!mainData) {
    return (
      <main className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-8 text-center shadow-sm">
          <h1 className="text-xl font-bold text-slate-900">
            Article not found
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            The requested article could not be found or is no longer available.
          </p>
          <Link
            href="/"
            className="mt-5 inline-flex items-center justify-center rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-800 transition"
          >
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  const imageSrc = mainData.imageUrl || mainData.url || mainData.image;
  const publishedDate =
    mainData.publishedAt || mainData.date || mainData.createdAt;
  const authorName = mainData.author || mainData.sourceName || mainData.source;
  const categoryName = mainData.category || mainData.section || "News";

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-100/80 to-white py-8 sm:py-12 px-4 sm:px-6">
      <article className="max-w-4xl mx-auto bg-white border border-slate-200/80 rounded-3xl shadow-sm overflow-hidden">
        <div className="px-6 sm:px-10 pt-6 pb-4 border-b border-slate-100 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition"
          >
            <span aria-hidden="true">&larr;</span>
            <span>All Articles</span>
          </Link>

          <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 border border-blue-100">
            {categoryName}
          </span>
        </div>

        <header className="px-6 sm:px-10 pt-7 pb-6">
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight tracking-tight">
            {mainData.title || "Untitled Article"}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-500">
            {authorName && (
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-blue-600" />
                <span className="font-medium text-slate-700">{authorName}</span>
              </div>
            )}
            {publishedDate && (
              <time dateTime={publishedDate} className="text-slate-500">
                {publishedDate}
              </time>
            )}
          </div>
        </header>

        {imageSrc && (
          <div className="px-6 sm:px-10">
            <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/70">
              <Image
                src={imageSrc}
                alt={mainData.title || "News article image"}
                fill
                sizes="(max-width: 768px) 100vw, 896px"
                className="object-cover"
                priority
                unoptimized
              />
            </div>
          </div>
        )}

        <div className="px-6 sm:px-10 py-8 sm:py-10">
          {mainData.text && (
            <div className="text-slate-700 text-base sm:text-lg leading-relaxed sm:leading-loose whitespace-pre-line">
              {mainData.text}
            </div>
          )}

          {Array.isArray(mainData.body) && mainData.body.length > 0 && (
            <div className="mt-6 space-y-5">
              {mainData.body.map((block, idx) => {
                if (typeof block === "string") {
                  return (
                    <p
                      key={idx}
                      className="text-slate-700 text-base sm:text-lg leading-relaxed"
                    >
                      {block}
                    </p>
                  );
                }

                if (block?.url) {
                  return (
                    <figure key={block.id ?? idx} className="my-6">
                      <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                        <Image
                          src={block.url}
                          alt={block.alt || mainData.title || "Article photo"}
                          fill
                          sizes="(max-width: 768px) 100vw, 896px"
                          className="object-cover"
                          unoptimized
                        />
                      </div>
                      {block.caption && (
                        <figcaption className="mt-2 text-center text-xs text-slate-500">
                          {block.caption}
                        </figcaption>
                      )}
                    </figure>
                  );
                }

                if (block?.text) {
                  return (
                    <p
                      key={block.id ?? idx}
                      className="text-slate-700 text-base sm:text-lg leading-relaxed"
                    >
                      {block.text}
                    </p>
                  );
                }

                return null;
              })}
            </div>
          )}
        </div>
      </article>
    </main>
  );
}

export default function Page(props: IPageProps) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-slate-50 py-12 px-4">
          <div className="max-w-4xl mx-auto h-96 rounded-3xl bg-slate-200 animate-pulse" />
        </main>
      }
    >
      <ArticleContent {...props} />
    </Suspense>
  );
}
