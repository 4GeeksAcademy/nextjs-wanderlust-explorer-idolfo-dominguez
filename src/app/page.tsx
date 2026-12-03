import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-4 text-center">
      {/* Hero */}
      <section className="flex max-w-3xl flex-col items-center gap-6 py-20 md:py-32">
        <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 sm:text-5xl md:text-6xl dark:text-zinc-50">
          Discover{" "}
          <span className="text-teal-600 dark:text-teal-400">Experiences</span>{" "}
          That Move You
        </h1>
        <p className="max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
          From street-food tours in Bangkok to sailing trips in the Adriatic —
          explore curated experiences around the world and build your
          wanderlust wishlist.
        </p>
        <Link
          href="/experiences"
          className="inline-flex h-12 items-center justify-center rounded-full bg-teal-600 px-8 text-base font-semibold text-white shadow-sm transition-colors hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-400"
        >
          Explore Experiences
        </Link>
      </section>

      {/* Highlights */}
      <section className="grid w-full max-w-5xl gap-6 pb-20 sm:grid-cols-3">
        {[
          {
            title: "100+ Curated Adventures",
            desc: "Vetted experiences across five unique categories.",
            icon: "🌍",
          },
          {
            title: "Smart Search & Filters",
            desc: "Find exactly what you're looking for. Share filtered links.",
            icon: "🔍",
          },
          {
            title: "Save Your Favorites",
            desc: "Build a wishlist of experiences you don't want to miss.",
            icon: "❤️",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="flex flex-col items-center gap-3 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <span className="text-3xl">{item.icon}</span>
            <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">
              {item.title}
            </h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              {item.desc}
            </p>
          </div>
        ))}
      </section>
    </main>
  );
}
