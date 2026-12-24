import React from "react";
import Image from "next/image";
import Link from "next/link";

export interface INewsArticle {
  id?: string | number;
  imageUrl?: string;
  category?: string;
  title: string;
  description?: string;
}

interface NewsCardProps {
  article: INewsArticle;
}

const NewsCard = ({ article }: NewsCardProps) => {
  // console.log("articls.....", article);
  return (
    <Link href={`/news/${article.id}`}>
      <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
        {article.imageUrl ? (
          <div className="relative h-48 w-full overflow-hidden bg-gray-100">
            <Image
              src={article.imageUrl}
              alt={article.title || "News image"}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        ) : (
          <div className="flex h-48 w-full items-center justify-center bg-gray-100 text-xs text-gray-400">
            ছবি নেই
          </div>
        )}

        <div className="flex flex-1 flex-col p-4">
          {article.category && (
            <span className="mb-2 inline-block w-fit rounded bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-600">
              {article.category}
            </span>
          )}

          <h3 className="line-clamp-2 text-base font-bold leading-snug text-gray-900 transition-colors group-hover:text-red-600">
            {article.title}
          </h3>

          {article.description && (
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-gray-600">
              {article.description}
            </p>
          )}
        </div>
      </article>
    </Link>
  );
};

export default NewsCard;
