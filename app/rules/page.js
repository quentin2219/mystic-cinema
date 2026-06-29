import Link from "next/link";
import { Bebas_Neue } from "next/font/google";

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
});

export default function RulesPage() {
  return (
    <main className={`min-h-screen bg-black text-white ${bebas.className}`}>
      <section className="min-h-screen px-8 py-8 md:px-16">
        <nav className="mb-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center border-2 border-red-600 text-2xl text-red-600">
              MC
            </div>
            <div className="text-3xl tracking-widest">Mystic Cinema</div>
          </Link>

          <div className="flex gap-10 text-2xl tracking-widest">
            <Link href="/" className="transition hover:text-red-500">
              Home
            </Link>
            <Link href="/leaderboard" className="transition hover:text-red-500">
              Leaderboard
            </Link>
            <Link href="/feedback" className="transition hover:text-red-500">
              Feedback
            </Link>
          </div>
        </nav>

        <div className="mx-auto max-w-5xl">
          <p className="mb-4 text-2xl tracking-[0.35em] text-red-500">
            HOW TO PLAY
          </p>

          <h1 className="mb-10 text-7xl tracking-widest md:text-8xl">
            Mystic Cinema Rules
          </h1>

          <div className="space-y-8 font-sans text-lg leading-8 text-gray-300">
            <div className="rounded-2xl border border-red-900/50 bg-zinc-950 p-8 shadow-[0_0_35px_rgba(220,38,38,0.15)]">
              <h2 className={`mb-4 text-4xl tracking-widest text-red-500 ${bebas.className}`}>
                Draft Rules
              </h2>
              <p>
                Each player will draft 5 new movies in theaters, one from each
                tier in the draft room. Players can draft the same movie.
              </p>
              <p className="mt-4">
                After your 5 movies are picked, you will start receiving points
                based on how much money each movie makes.
              </p>
              <p className="mt-4">
                There is no draft order or specific time you have to draft. Your
                movie selections just have to be made before Friday to count for
                that week’s total.
              </p>
            </div>

            <div className="rounded-2xl border border-red-900/50 bg-zinc-950 p-8 shadow-[0_0_35px_rgba(220,38,38,0.15)]">
              <h2 className={`mb-4 text-4xl tracking-widest text-red-500 ${bebas.className}`}>
                Weekly Competition
              </h2>
              <p>
                Point totals are calculated from Monday to Sunday, with
                leaderboard updates every Monday.
              </p>
              <p className="mt-4">
                Every week, you are competing to have the highest total points
                from your 5 movies.
              </p>
              <p className="mt-4">
                The winner will be the player with the most points on July 31st.
              </p>
            </div>

            <div className="rounded-2xl border border-red-900/50 bg-zinc-950 p-8 shadow-[0_0_35px_rgba(220,38,38,0.15)]">
              <h2 className={`mb-4 text-4xl tracking-widest text-red-500 ${bebas.className}`}>
                Scoring
              </h2>

              <p className="text-xl font-bold text-white">
                Total Gross — 1 point per $10M
              </p>

              <p className="mt-4">
                If one of your movies had $300M last week and now has $400M,
                you will get 10 more points added to your score.
              </p>

              <div className="mt-8 rounded-xl border border-red-800/50 bg-black p-6">
                <h3 className={`mb-4 text-3xl tracking-widest text-white ${bebas.className}`}>
                  Example: Toy Story 5
                </h3>

                <div className="grid gap-4 md:grid-cols-3">
                  <div className="rounded-lg bg-zinc-900 p-5">
                    <p className="text-sm uppercase tracking-widest text-red-500">
                      Week 1
                    </p>
                    <p className="mt-2 text-3xl font-bold text-white">$328M</p>
                    <p className="text-gray-400">32.8 points</p>
                  </div>

                  <div className="rounded-lg bg-zinc-900 p-5">
                    <p className="text-sm uppercase tracking-widest text-red-500">
                      Week 2
                    </p>
                    <p className="mt-2 text-3xl font-bold text-white">$428M</p>
                    <p className="text-gray-400">+10 points</p>
                  </div>

                  <div className="rounded-lg bg-red-600 p-5">
                    <p className="text-sm uppercase tracking-widest text-red-100">
                      New Total
                    </p>
                    <p className="mt-2 text-3xl font-bold text-white">42.8</p>
                    <p className="text-red-100">points</p>
                  </div>
                </div>
              </div>

              <p className="mt-6">
                The worldwide gross amount will be updated weekly, and the
                points will be added to your score.
              </p>
            </div>

            <div className="rounded-2xl border border-red-900/50 bg-zinc-950 p-8 shadow-[0_0_35px_rgba(220,38,38,0.15)]">
              <h2 className={`mb-4 text-4xl tracking-widest text-red-500 ${bebas.className}`}>
                League Format
              </h2>
              <p>
                There is one league, and everyone is competing with each other
                for the most points.
              </p>
              <p className="mt-4">
                All box office numbers come from Box Office Mojo.
              </p>
            </div>

            <div className="pt-6">
              <Link
                href="/"
                className="inline-block rounded-lg border border-red-500 bg-red-600 px-10 py-4 text-2xl tracking-widest text-white shadow-[0_0_25px_rgba(220,38,38,0.55)] transition hover:bg-red-700"
              >
                Back Home
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}