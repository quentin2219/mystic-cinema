"use client";

import { useState } from "react";

const tiers = [
  {
    name: "Blockbusters",
    movies: [
      {
        title: "Supergirl",
        tier: "Blockbuster",
        image: "https://image.tmdb.org/t/p/w500/xhei2GX9L2H1eQlrHeFw44VNLd1.jpg",
        critics: "57%",
        audience: "76%",
        director: "Craig Gillespie",
        budget: "$170 million",
        releaseDate: "June 26, 2026",
      },
      {
        title: "Minions and Monsters",
        tier: "Blockbuster",
        image:
          "https://image.tmdb.org/t/p/original/s2IruLQG6577vX9SBMhuoEqK4WF.jpg",
        critics: "N/A",
        audience: "N/A",
        director: "Pierre Coffin",
        budget: "$85 million",
        releaseDate: "July 1, 2026",
      },
      {
        title: "Toy Story 5",
        tier: "Blockbuster",
        image:
          "https://image.tmdb.org/t/p/original/sfQtVlIHljToOwYjhe21KPGzZWK.jpg",
        critics: "93%",
        audience: "95%",
        director: "Andrew Stanton",
        budget: "$250 million",
        releaseDate: "June 19, 2026",
      },
    ],
  },
  {
    name: "Unreleased",
    movies: [
      {
        title: "Spider-Man BND",
        tier: "Unreleased",
        image:
          "https://image.tmdb.org/t/p/original/yyB2VJEW3an2xCdcYCPQhn9QERR.jpg",
        critics: "N/A",
        audience: "N/A",
        director: "Destin Daniel Cretton",
        budget: "$275 million",
        releaseDate: "July 31, 2026",
      },
      {
        title: "The Odyssey",
        tier: "Unreleased",
        image:
          "https://image.tmdb.org/t/p/original/pe5cCoX5iIb5IWKPsbPkCwjLFHt.jpg",
        critics: "N/A",
        audience: "N/A",
        director: "Christopher Nolan",
        budget: "$250 million",
        releaseDate: "July 17, 2026",
      },
      {
        title: "Moana",
        tier: "Unreleased",
        image:
          "https://image.tmdb.org/t/p/original/zKVgiv5qHCvCLT4A2ymJi5QeXDH.jpg",
        critics: "N/A",
        audience: "N/A",
        director: "Thomas Kail",
        budget: "$200 million",
        releaseDate: "July 10, 2026",
      },
      {
        title: "Evil Dead Burn",
        tier: "Unreleased",
        image:
          "https://image.tmdb.org/t/p/original/ztadKzIIR0ERYqpHteaPFtk7inP.jpg",
        critics: "N/A",
        audience: "N/A",
        director: "Sébastien Vaniček",
        budget: "$20 million",
        releaseDate: "July 10, 2026",
      },
    ],
  },
  {
    name: "Mid Budget",
    movies: [
      {
        title: "Masters of the Universe",
        tier: "Mid Budget",
        image:
          "https://image.tmdb.org/t/p/original/vd1UJE1fYTLQX2z8ulhf8U2uo5E.jpg",
        critics: "68%",
        audience: "86%",
        director: "Travis Knight",
        budget: "$175 million",
        releaseDate: "June 5, 2026",
      },
      {
        title: "Scary Movie",
        tier: "Mid Budget",
        image:
          "https://image.tmdb.org/t/p/original/reZ8NInXjMkkaOpUHcI3Pn7iaRN.jpg",
        critics: "23%",
        audience: "65%",
        director: "Michael Tiddes",
        budget: "$30 million",
        releaseDate: "June 5, 2026",
      },
      {
        title: "Disclosure Day",
        tier: "Mid Budget",
        image:
          "https://image.tmdb.org/t/p/original/AnJ8IQJI23hNpYXVNaythu061Ru.jpg",
        critics: "80%",
        audience: "70%",
        director: "Steven Spielberg",
        budget: "$115 million",
        releaseDate: "June 12, 2026",
      },
      {
        title: "Mando and Grogu",
        tier: "Mid Budget",
        image:
          "https://image.tmdb.org/t/p/original/5Vi8dSauVwH1HOsiZceDMbRr1Ca.jpg",
        critics: "60%",
        audience: "87%",
        director: "Jon Favreau",
        budget: "$160 million",
        releaseDate: "May 22, 2026",
      },
    ],
  },
  {
    name: "Low Budget",
    movies: [
      {
        title: "Leviticus",
        tier: "Low Budget",
        image:
          "https://image.tmdb.org/t/p/original/cu0XnXLzJGPeI0msCoJKgnEecKz.jpg",
        critics: "92%",
        audience: "82%",
        director: "Adrian Chiarella",
        budget: "$4 million",
        releaseDate: "June 19, 2026",
      },
      {
        title: "The Death of Robin Hood",
        tier: "Low Budget",
        image:
          "https://image.tmdb.org/t/p/original/4cD7KeABHyzeJmzdA6QKe36fp2d.jpg",
        critics: "67%",
        audience: "57%",
        director: "Michael Sarnoski",
        budget: "$20 million",
        releaseDate: "June 19, 2026",
      },
      {
        title: "The Breadwinner",
        tier: "Low Budget",
        image:
          "https://image.tmdb.org/t/p/original/4apG9Xk6HQvV48JKEjSUeiebju7.jpg",
        critics: "20%",
        audience: "86%",
        director: "Eric Appel",
        budget: "$25 million",
        releaseDate: "May 29, 2026",
      },
      {
        title: "Pressure",
        tier: "Low Budget",
        image:
          "https://image.tmdb.org/t/p/original/gFjEggtrejCN79r6SXRjM269OtG.jpg",
        critics: "87%",
        audience: "95%",
        director: "Anthony Maras",
        budget: "$80 million",
        releaseDate: "May 29, 2026",
      },
    ],
  },
  {
    name: "Small Budget",
    movies: [
      {
        title: "Obsession",
        tier: "Small Budget",
        image:
          "https://image.tmdb.org/t/p/original/bRwnj8WEKBCvmfeUNOukJPwB43K.jpg",
        critics: "94%",
        audience: "94%",
        director: "Curry Barker",
        budget: "$750k",
        releaseDate: "May 15, 2026",
      },
      {
        title: "Backrooms",
        tier: "Small Budget",
        image:
          "https://image.tmdb.org/t/p/original/rhGx6E3qRNMgj3i5su2oukNHwIQ.jpg",
        critics: "88%",
        audience: "74%",
        director: "Kane Parsons",
        budget: "$10 million",
        releaseDate: "May 29, 2026",
      },
      {
        title: "The Furious",
        tier: "Small Budget",
        image:
          "https://image.tmdb.org/t/p/original/zP19YO60jwEsfKd5Qf1UvA5uJu8.jpg",
        critics: "98%",
        audience: "95%",
        director: "Kenji Tanigak",
        budget: "$20 million",
        releaseDate: "June 12, 2026",
      },
      {
        title: "Girls Like Girls",
        tier: "Small Budget",
        image:
          "https://image.tmdb.org/t/p/original/lFjtAAK5jCPXdcKIgpVJ54Hm0G0.jpg",
        critics: "85%",
        audience: "90%",
        director: "Hayley Kiyoko",
        budget: "$1 million",
        releaseDate: "June 19, 2026",
      },
    ],
  },
];

export default function DraftPage() {
  const [activeMovie, setActiveMovie] = useState(null);
  const [selectedMovies, setSelectedMovies] = useState({});
  const [showSubmitPopup, setShowSubmitPopup] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [playerName, setPlayerName] = useState("");
  const [playerEmail, setPlayerEmail] = useState("");

  function selectMovie(movie) {
    setSelectedMovies((prev) => ({
      ...prev,
      [movie.tier]: movie.title,
    }));

    setActiveMovie(null);
  }

  function submitLineup() {
    const formLink = `https://docs.google.com/forms/d/e/1FAIpQLSckumlcZkTMkDKUbNQGVXCRecIwq8qz4iLAZovnm0duAlZjCw/viewform?usp=pp_url&entry.1769949552=${encodeURIComponent(
      playerName
    )}&entry.1972409973=${encodeURIComponent(
      playerEmail
    )}&entry.842777363=${encodeURIComponent(
      selectedMovies["Blockbuster"]
    )}&entry.1107421778=${encodeURIComponent(
      selectedMovies["Unreleased"]
    )}&entry.1482052527=${encodeURIComponent(
      selectedMovies["Mid Budget"]
    )}&entry.1354820798=${encodeURIComponent(
      selectedMovies["Low Budget"]
    )}&entry.1449703828=${encodeURIComponent(
      selectedMovies["Small Budget"]
    )}`;

    window.open(formLink, "_blank");
    setSubmitted(true);
  }

  const selectedCount = Object.keys(selectedMovies).length;
  const readyToSubmit =
    playerName.trim() !== "" && playerEmail.trim() !== "";

  return (
    <main className="min-h-screen bg-black px-4 py-7 text-white md:px-8 md:py-10">
      <section className="mx-auto max-w-6xl">
        <p className="text-sm tracking-[0.35em] text-red-500 md:text-xl">
          MYSTIC CINEMA
        </p>

        <h1 className="mt-3 text-4xl tracking-widest md:text-8xl">
          Draft Room
        </h1>

        <p className="mt-4 max-w-md font-sans text-sm text-gray-400 md:text-base">
          Select one movie from each tier. Tap a card to view details.
        </p>

        <div className="mt-5 rounded-2xl border border-red-900/60 bg-zinc-950 p-4 font-sans">
          <p className="text-sm text-gray-400">Your lineup</p>
          <p className="mt-1 text-2xl font-bold text-white">
            {selectedCount} / {tiers.length} selected
          </p>
        </div>

        {tiers.map((tierGroup) => (
          <section key={tierGroup.name} className="pt-12">
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <p className="font-sans text-sm text-red-500">
                  Pick 1 movie from this tier
                </p>
                <h2 className="text-4xl tracking-widest md:text-6xl">
                  {tierGroup.name}
                </h2>
              </div>

              {selectedMovies[tierGroup.movies[0].tier] && (
                <p className="rounded-full bg-green-500 px-3 py-1 font-sans text-xs font-bold text-black">
                  ✓ Selected
                </p>
              )}
            </div>

            {selectedMovies[tierGroup.movies[0].tier] && (
              <div className="mb-5 rounded-2xl border border-green-500 bg-green-950/30 p-3 font-sans text-sm text-green-300 md:text-base">
                ✅ Selected {selectedMovies[tierGroup.movies[0].tier]}.
              </div>
            )}

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
              {tierGroup.movies.map((movie) => {
                const isSelected = selectedMovies[movie.tier] === movie.title;
                const anotherMovieSelected =
                  selectedMovies[movie.tier] && !isSelected;

                return (
                  <button
                    key={movie.title}
                    onClick={() => setActiveMovie(movie)}
                    className={`group relative overflow-hidden rounded-2xl bg-zinc-950 text-left transition duration-300 hover:-translate-y-2 ${
                      isSelected
                        ? "ring-2 ring-green-500 shadow-[0_0_30px_rgba(34,197,94,0.45)]"
                        : anotherMovieSelected
                        ? "opacity-50 shadow-[0_0_18px_rgba(0,0,0,0.5)]"
                        : "shadow-[0_0_18px_rgba(0,0,0,0.5)] hover:shadow-[0_0_28px_rgba(220,38,38,0.35)]"
                    }`}
                  >
                    {isSelected && (
                      <div className="absolute left-2 top-2 z-20 rounded-full bg-green-500 px-2 py-1 font-sans text-xs font-bold text-black">
                        ✓ Selected
                      </div>
                    )}

                    <img
                      src={movie.image}
                      alt={movie.title}
                      className="h-52 w-full object-cover object-center transition duration-300 group-hover:scale-105 md:h-64"
                    />

                    <div className="h-28 p-3">
                      <p className="text-xs tracking-[0.2em] text-red-500">
                        {movie.tier}
                      </p>
                      <h3 className="mt-1 text-2xl tracking-widest md:text-3xl">
                        {movie.title}
                      </h3>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </section>

      <div className="mt-16 flex justify-center">
        <button
          disabled={selectedCount !== tiers.length}
          onClick={() => setShowSubmitPopup(true)}
          className={`rounded-2xl px-12 py-5 text-3xl tracking-widest transition ${
            selectedCount === tiers.length
              ? "bg-red-600 text-white shadow-[0_0_30px_rgba(220,38,38,0.55)] hover:bg-red-700"
              : "cursor-not-allowed bg-zinc-800 text-zinc-500"
          }`}
        >
          Submit Lineup
        </button>
      </div>

      {activeMovie && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 px-4 py-6 backdrop-blur-sm">
          <div className="relative max-h-[90vh] w-full max-w-sm overflow-y-auto rounded-3xl border border-red-900/60 bg-zinc-950 shadow-[0_0_60px_rgba(220,38,38,0.35)] md:max-w-md">
            <button
              onClick={() => setActiveMovie(null)}
              className="absolute right-5 top-4 z-20 font-sans text-3xl text-gray-300 hover:text-white"
            >
              ×
            </button>

            <img
              src={activeMovie.image}
              alt={activeMovie.title}
              className="h-44 w-full object-cover object-center md:h-56"
            />

            <div className="p-5 md:p-6">
              <p className="text-base tracking-[0.3em] text-red-500">
                {activeMovie.tier}
              </p>

              <h2 className="mt-2 text-4xl tracking-widest md:text-5xl">
                {activeMovie.title}
              </h2>

              <div className="mt-5 grid grid-cols-2 gap-3 font-sans">
                <div className="rounded-xl bg-black p-3">
                  <p className="text-sm text-gray-500">🍅 Critics</p>
                  <p className="mt-1 text-2xl font-bold">
                    {activeMovie.critics}
                  </p>
                </div>

                <div className="rounded-xl bg-black p-3">
                  <p className="text-sm text-gray-500">🍿 Audience</p>
                  <p className="mt-1 text-2xl font-bold">
                    {activeMovie.audience}
                  </p>
                </div>

                <div className="rounded-xl bg-black p-3">
                  <p className="text-sm text-gray-500">🎬 Director</p>
                  <p className="mt-1 font-bold">{activeMovie.director}</p>
                </div>

                <div className="rounded-xl bg-black p-3">
                  <p className="text-sm text-gray-500">💵 Budget</p>
                  <p className="mt-1 font-bold">{activeMovie.budget}</p>
                </div>

                <div className="col-span-2 rounded-xl bg-black p-3">
                  <p className="text-sm text-gray-500">📅 Release Date</p>
                  <p className="mt-1 font-bold">{activeMovie.releaseDate}</p>
                </div>
              </div>

              <button
                onClick={() => selectMovie(activeMovie)}
                className={`mt-5 w-full rounded-xl px-8 py-4 text-2xl tracking-widest transition ${
                  selectedMovies[activeMovie.tier] === activeMovie.title
                    ? "bg-green-500 text-black shadow-[0_0_30px_rgba(34,197,94,0.5)]"
                    : "bg-red-600 text-white shadow-[0_0_30px_rgba(220,38,38,0.55)] hover:bg-red-700"
                }`}
              >
                {selectedMovies[activeMovie.tier] === activeMovie.title
                  ? "✓ Selected"
                  : "Select Movie"}
              </button>
            </div>
          </div>
        </div>
      )}

      {showSubmitPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 px-4 py-6 backdrop-blur-sm">
          <div className="relative w-full max-w-sm rounded-3xl border border-red-900/60 bg-zinc-950 p-6 shadow-[0_0_60px_rgba(220,38,38,0.35)]">
            {!submitted ? (
              <>
                <button
                  onClick={() => setShowSubmitPopup(false)}
                  className="absolute right-5 top-4 font-sans text-3xl text-gray-300 hover:text-white"
                >
                  ×
                </button>

                <p className="text-sm tracking-[0.35em] text-red-500">
                  FINAL STEP
                </p>

                <h2 className="mt-2 text-4xl tracking-widest">
                  Submit Lineup
                </h2>

                <p className="mt-3 font-sans text-sm text-gray-400">
                  Enter your name and email. Then we’ll open your pre-filled
                  Google Form so you can officially submit your lineup.
                </p>

                <div className="mt-5 space-y-3 font-sans">
                  <input
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value)}
                    placeholder="Name"
                    className="w-full rounded-xl border border-zinc-700 bg-black px-4 py-3 text-white outline-none focus:border-red-600"
                  />

                  <input
                    value={playerEmail}
                    onChange={(e) => setPlayerEmail(e.target.value)}
                    placeholder="Email"
                    type="email"
                    className="w-full rounded-xl border border-zinc-700 bg-black px-4 py-3 text-white outline-none focus:border-red-600"
                  />
                </div>

                <div className="mt-5 rounded-2xl border border-zinc-800 bg-black p-4 font-sans text-sm text-gray-300">
                  <p>🎬 {selectedMovies["Blockbuster"]}</p>
                  <p>🎬 {selectedMovies["Unreleased"]}</p>
                  <p>🎬 {selectedMovies["Mid Budget"]}</p>
                  <p>🎬 {selectedMovies["Low Budget"]}</p>
                  <p>🎬 {selectedMovies["Small Budget"]}</p>
                </div>

                <button
                  disabled={!readyToSubmit}
                  onClick={submitLineup}
                  className={`mt-5 w-full rounded-xl px-8 py-4 text-2xl tracking-widest transition ${
                    readyToSubmit
                      ? "bg-red-600 text-white shadow-[0_0_30px_rgba(220,38,38,0.55)] hover:bg-red-700"
                      : "cursor-not-allowed bg-zinc-800 text-zinc-500"
                  }`}
                >
                  Submit My Lineup
                </button>
              </>
            ) : (
              <>
                <h2 className="text-4xl tracking-widest">🎉 Almost Done!</h2>

                <p className="mt-4 font-sans text-gray-300">
                  Your Mystic Cinema lineup has been loaded into the Google
                  Form.
                </p>

                <p className="mt-3 font-sans text-gray-300">
                  Click submit on the Google Form tab to officially save your
                  picks.
                </p>

                <p className="mt-3 font-sans text-gray-300">
                  Once you submit the Google Form, your picks will be recorded.
                </p>

                <p className="mt-3 font-sans text-gray-300">
                  Check back every Monday to see how your movies performed and
                  where you rank on the leaderboard.
                </p>

                <p className="mt-3 font-sans text-gray-300">Good luck! 🍿</p>

                <div className="mt-6 flex gap-3">
  <a
    href="https://discord.gg/D2tQrpjSQ"
    target="_blank"
    rel="noopener noreferrer"
    className="flex-1 rounded-xl bg-indigo-600 px-6 py-4 text-center text-xl tracking-widest text-white transition hover:bg-indigo-700"
  >
    Discord
  </a>

  <button
    onClick={() => setShowSubmitPopup(false)}
    className="flex-1 rounded-xl bg-red-600 px-6 py-4 text-2xl tracking-widest text-white shadow-[0_0_30px_rgba(220,38,38,0.55)] hover:bg-red-700"
  >
    Continue
  </button>
</div>
              </>
            )}
          </div>
        </div>
      )}
    </main>
  );
}