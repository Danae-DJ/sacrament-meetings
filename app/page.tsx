import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Home | Greenville Ward",
  description:
    "Sacrament Meeting Planner for Greenville Ward. Organize and explore sacrament meeting agendas, speakers, and hymns.",
};

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
      <Image
        src="/chapel1.jpg"
        alt="Illustration of a chapel"
        width={300}
        height={200}
        className="h-auto w-full max-w-[300px]"
        priority
      />

      <h1 className="mb-4 mt-6 text-3xl font-bold text-olive">
        Sacrament Meeting Planner
      </h1>

      <p className="max-w-xl text-lg">
        Organize and explore sacrament meeting agendas for Greenvilla Ward.
      </p>
    </main>
  );
}
