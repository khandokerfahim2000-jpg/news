import { Suspense } from "react";
import Marque from "./components/Marque";
import MainNews from "./components/MainNews";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Suspense
        fallback={
          <div className="bg-red-700 container mx-auto h-10 my-2 animate-pulse" />
        }
      >
        <Marque />
      </Suspense>

      {/* Main News Feed */}
      <main className="container mx-auto px-4 py-6">
        <Suspense
          fallback={<div className="h-64 bg-slate-200 rounded animate-pulse" />}
        >
          <MainNews />
        </Suspense>
      </main>
    </div>
  );
}
