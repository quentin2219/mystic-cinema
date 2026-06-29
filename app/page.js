import { Bebas_Neue } from "next/font/google";

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
});
const movies = [
  {
    title: "Evil Dead Burn",
    year: "2026",
    image:
      "https://image.tmdb.org/t/p/original/ztadKzIIR0ERYqpHteaPFtk7inP.jpg",
  },
  {
    title: "Moana",
    year: "2026",
    image:
      "https://image.tmdb.org/t/p/original/zKVgiv5qHCvCLT4A2ymJi5QeXDH.jpg",
  },
  {
    title: "The Odyssey",
    year: "2026",
    image:
      "https://image.tmdb.org/t/p/original/pe5cCoX5iIb5IWKPsbPkCwjLFHt.jpg",
  },
  {
    title: "Spider-Man: Brand New Day",
    year: "2026",
    image:
      "https://image.tmdb.org/t/p/original/yyB2VJEW3an2xCdcYCPQhn9QERR.jpg",
  },
  {
    title: "Minions & Monsters",
    year: "2026",
    image:
      "https://image.tmdb.org/t/p/original/s2IruLQG6577vX9SBMhuoEqK4WF.jpg",
  },
  {
    title: "Toy Story 5",
    year: "2026",
    image:
      "https://image.tmdb.org/t/p/original/sfQtVlIHljToOwYjhe21KPGzZWK.jpg",
  },
  {
    title: "Supergirl",
    year: "2026",
    image:
      "https://image.tmdb.org/t/p/w500/xhei2GX9L2H1eQlrHeFw44VNLd1.jpg",
  },
  {
    title: "Masters of the Universe",
    year: "2026",
    image:
      "https://image.tmdb.org/t/p/original/vd1UJE1fYTLQX2z8ulhf8U2uo5E.jpg",
  },
  {
    title: "Scary Movie",
    year: "2026",
    image:
      "https://image.tmdb.org/t/p/original/reZ8NInXjMkkaOpUHcI3Pn7iaRN.jpg",
  },
  {
    title: "Disclosure Day",
    year: "2026",
    image:
      "https://image.tmdb.org/t/p/original/AnJ8IQJI23hNpYXVNaythu061Ru.jpg",
  },
  {
    title: "The Mandalorian and Grogu",
    year: "2026",
    image:
      "https://image.tmdb.org/t/p/original/5Vi8dSauVwH1HOsiZceDMbRr1Ca.jpg",
  },
  {
    title: "Leviticus",
    year: "2026",
    image:
      "https://image.tmdb.org/t/p/original/cu0XnXLzJGPeI0msCoJKgnEecKz.jpg",
  },
  {
    title: "The Death of Robin Hood",
    year: "2026",
    image:
      "https://image.tmdb.org/t/p/original/4cD7KeABHyzeJmzdA6QKe36fp2d.jpg",
  },
  {
    title: "The Breadwinner",
    year: "2026",
    image:
      "https://image.tmdb.org/t/p/original/4apG9Xk6HQvV48JKEjSUeiebju7.jpg",
  },
  {
    title: "Pressure",
    year: "2026",
    image:
      "https://image.tmdb.org/t/p/original/gFjEggtrejCN79r6SXRjM269OtG.jpg",
  },
  {
    title: "Obsession",
    year: "2026",
    image:
      "https://image.tmdb.org/t/p/original/bRwnj8WEKBCvmfeUNOukJPwB43K.jpg",
  },
  {
    title: "Backrooms",
    year: "2026",
    image:
      "https://image.tmdb.org/t/p/original/rhGx6E3qRNMgj3i5su2oukNHwIQ.jpg",
  },
  {
    title: "The Furious",
    year: "2026",
    image:
      "https://image.tmdb.org/t/p/original/zP19YO60jwEsfKd5Qf1UvA5uJu8.jpg",
  },
  {
    title: "Girls Like Girls",
    year: "2026",
    image:
      "https://image.tmdb.org/t/p/original/lFjtAAK5jCPXdcKIgpVJ54Hm0G0.jpg",
  },
];

export default function Home() {
  return (
    <main className={`min-h-screen bg-black text-white ${bebas.className}`}>
      <section className="relative min-h-screen overflow-hidden bg-black">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black to-red-950/30" />
        <div className="absolute right-0 top-0 h-full w-1/2 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.35),transparent_45%)]" />

        <nav className="relative z-10 flex items-center justify-between px-10 py-8 md:px-14">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center border-2 border-red-600 text-2xl text-red-600">
              MC
            </div>
            <div className="text-3xl tracking-widest text-white">
              Mystic Cinema
            </div>
          </div>

          <div className="flex gap-10 text-2xl tracking-widest text-white">
            <a href="/rules" className="transition hover:text-red-500 hover:drop-shadow-[0_0_12px_rgba(239,68,68,0.9)]">
              Rules
            </a>
            <a href="/leaderboard" className="transition hover:text-red-500 hover:drop-shadow-[0_0_12px_rgba(239,68,68,0.9)]">
              Leaderboard
            </a>
            <a href="/feedback" className="transition hover:text-red-500 hover:drop-shadow-[0_0_12px_rgba(239,68,68,0.9)]">
              Feedback
            </a>
          </div>
        </nav>

        <div className="relative z-10 grid min-h-[78vh] grid-cols-1 items-center px-10 md:grid-cols-2 md:px-14">
          <div>
            <div className="mb-6 flex items-center gap-4 text-2xl tracking-[0.35em] text-red-500">
              <span className="h-px w-16 bg-red-600" />
              Fantasy Box Office Draft
              <span className="h-px w-16 bg-red-600" />
            </div>

            <h1 className="mb-6 text-[7rem] leading-[0.85] tracking-[0.18em] md:text-[10rem]">
              <span className="block text-white">Mystic</span>
              <span className="block text-red-600">Cinema</span>
            </h1>

            <p className="mb-8 max-w-xl font-sans text-xl leading-relaxed text-gray-300 md:text-2xl">
              Draft your ultimate movie lineup.
              <br />
              Compete with friends and prove your movie taste.
            </p>

            <a
  href="/draft"
  className="inline-block rounded-lg border border-red-500 bg-red-600 px-12 py-5 text-3xl tracking-widest text-white shadow-[0_0_25px_rgba(220,38,38,0.55)] transition hover:bg-red-700 hover:shadow-[0_0_40px_rgba(220,38,38,0.85)]"
>
  Select Movies →
</a>
          </div>

          <div className="hidden justify-center md:flex">
            <div className="relative h-[420px] w-[420px]">
              <div className="absolute inset-0 rounded-full bg-red-600/20 blur-3xl" />

              <div className="relative flex h-full w-full items-center justify-center">
                <div className="relative h-72 w-72 rotate-45 border-[18px] border-zinc-800 shadow-[0_0_40px_rgba(220,38,38,0.45)]">
                  <div className="absolute inset-10 border-4 border-red-600/70" />
                </div>

                <div className="absolute bottom-24 flex items-end gap-3">
                  <div className="h-20 w-6 bg-red-700" />
                  <div className="h-32 w-6 bg-red-600" />
                  <div className="h-24 w-6 bg-red-500" />
                  <div className="h-40 w-6 bg-red-700" />
                  <div className="h-28 w-6 bg-red-600" />
                </div>

                <div className="absolute top-16 h-32 w-3 bg-red-500 shadow-[0_0_35px_rgba(239,68,68,1)]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-black px-10 pb-20 md:px-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.3em] text-red-500">
              Draft Board Preview
            </p>
            <h2 className="text-3xl font-black">Trending Movies</h2>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
          {movies.map((movie) => (
            <div
              key={movie.title}
              className="cursor-pointer overflow-hidden rounded-xl bg-zinc-900 transition hover:scale-105 hover:bg-zinc-800"
            >
              <img
                src={movie.image}
                alt={movie.title}
                className="h-80 w-full object-cover"
              />

              <div className="p-4">
                <h3 className="font-bold">{movie.title}</h3>
                <p className="text-gray-400">{movie.year}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}