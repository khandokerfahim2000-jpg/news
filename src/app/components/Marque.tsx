import React from "react";
import Marquee from "react-fast-marquee";
import Link from "next/link";

interface IMarquee {
  id: string | number;
  title: string;
}

const Marque = async () => {
  

  const data = await fetch("https://news-api-v2.vercel.app/api/news?limit=10");
  const res = await data.json();
  const dataArray: IMarquee[] = res.data;

  return (
    <div className="bg-red-700 container mx-auto flex my-2">
      <p className="font-bold bg-red-800 py-2 px-2 text-white shrink-0">
        সর্বশেষ
      </p>
      <Marquee direction="left">
        {dataArray.map((everydata) => (
          <div key={everydata.id} className="flex">
            <Link href={`/news/${everydata.id}`}>
              <p className="ml-8 text-white font-bold hover:underline">
                {everydata.title}
              </p>
            </Link>
          </div>
        ))}
      </Marquee>
    </div>
  );
};

export default Marque;
