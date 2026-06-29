import Link from "next/link";
import { Bebas_Neue } from "next/font/google";

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
});

// Update this manually from your Google Sheet every Monday
const players = [
  { rank: 1, name: "Quentin Jenkins", score: 0 },
  { rank: 2, name: "Player 2", score: 0 },
  { rank: 3, name: "Player 3", score: 0 },
  { rank: 4, name: "Player 4", score: 0 },
  { rank: 5, name: "Player 5", score: 0 },
  { rank: 6, name: "Player 6", score: 0 },
];

export default function LeaderboardPage() {
  const topThree = players.slice(0, 3);
  const rest = players.slice(3);

  return (
    <main className={`min-h-screen bg-black text-white ${bebas.className}`}>
      <section className="min-h-screen px-8 py-8 md:px-16">
        <nav className="mb-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center border-2 border-red-600 text-2xl text-red-600">
              MC
            </div>
            <div className="text-3xl tracking-widest">Mystic Cinema</div>
          </Link>

          <div className="flex gap-10 text-2xl tracking-widest">
            <Link href="/rules" className="transition hover:text-red-500">
              Rules
            </Link>
            <Link href="/" className="transition hover:text-red-500">
              Home
            </Link>
            <a
              href="https://discord.gg/D2tQrpjSQ"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-red-500"
            >
              Discord
            </a>
          </div>
        </nav>

        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-2xl tracking-[0.35em] text-red-500">
            WEEKLY STANDINGS
          </p>

          <h1 className="mb-4 text-7xl tracking-widest md:text-8xl">
            Leaderboard
          </h1>

          <p className="mb-12 max-w-2xl font-sans text-gray-400">
            Scores update every Monday after the weekend box office numbers are
            added.
          </p>

          <div className="mb-16 grid items-end gap-6 md:grid-cols-3">
            <div className="order-2 rounded-2xl border border-zinc-700 bg-zinc-950 p-8 text-center shadow-[0_0_25px_rgba(192,192,192,0.15)] md:order-1">
              <div className="mb-3 text-5xl">🥈</div>
              <p className="text-3xl tracking-widest text-gray-300">
                2nd Place
              </p>
              <h2 className="mt-4 text-5xl tracking-widest">
                {topThree[1].name}
              </h2>
              <p className="mt-4 font-sans text-2xl text-gray-300">
                {topThree[1].score} pts
              </p>
            </div>

            <div className="order-1 rounded-2xl border border-yellow-500/70 bg-zinc-950 p-10 text-center shadow-[0_0_45px_rgba(234,179,8,0.25)] md:order-2 md:-translate-y-8">
              <div className="mb-3 text-6xl">🥇</div>
              <p className="text-4xl tracking-widest text-yellow-400">
                1st Place
              </p>
              <h2 className="mt-4 text-6xl tracking-widest">
                {topThree[0].name}
              </h2>
              <p className="mt-4 font-sans text-3xl text-gray-200">
                {topThree[0].score} pts
              </p>
            </div>

            <div className="order-3 rounded-2xl border border-orange-800/70 bg-zinc-950 p-8 text-center shadow-[0_0_25px_rgba(194,65,12,0.15)]">
              <div className="mb-3 text-5xl">🥉</div>
              <p className="text-3xl tracking-widest text-orange-400">
                3rd Place
              </p>
              <h2 className="mt-4 text-5xl tracking-widest">
                {topThree[2].name}
              </h2>
              <p className="mt-4 font-sans text-2xl text-gray-300">
                {topThree[2].score} pts
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-red-900/50 bg-zinc-950 p-6 shadow-[0_0_35px_rgba(220,38,38,0.15)]">
            <div className="mb-4 grid grid-cols-3 border-b border-zinc-800 pb-4 font-sans text-sm uppercase tracking-widest text-gray-500">
              <p>Rank</p>
              <p>Player</p>
              <p className="text-right">Score</p>
            </div>

            <div className="space-y-3">
              {rest.map((player) => (
                <div
                  key={player.rank}
                  className="grid grid-cols-3 items-center rounded-xl bg-black p-5 font-sans text-lg text-gray-300 transition hover:bg-zinc-900"
                >
                  <p>#{player.rank}</p>
                  <p>{player.name}</p>
                  <p className="text-right font-bold text-white">
                    {player.score} pts
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 font-sans text-gray-500 md:flex-row md:items-center md:justify-between">
            <p>
              Leaderboard updates every Monday after worldwide box office totals
              are updated.
            </p>

            <a
              href="https://discord.gg/D2tQrpjSQ"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-red-700 px-5 py-3 text-center text-white transition hover:bg-red-700"
            >
              Join the Discord
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}