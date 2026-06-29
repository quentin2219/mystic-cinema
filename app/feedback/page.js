"use client";

import { useState } from "react";
import Link from "next/link";
import { Bebas_Neue } from "next/font/google";

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
});

export default function FeedbackPage() {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [thoughts, setThoughts] = useState("");
  const [featureRequest, setFeatureRequest] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit() {
    if (!rating && !thoughts && !featureRequest) return;

    const formLink = `https://docs.google.com/forms/d/e/1FAIpQLSdyPElEQeVsMxx0CoL5MUHaVHJ7TJwfRkD4--9B2nMSOYu9Yg/viewform?usp=pp_url&entry.2109677970=${encodeURIComponent(
      rating
    )}&entry.622957056=${encodeURIComponent(
      thoughts
    )}&entry.402759463=${encodeURIComponent(featureRequest)}`;

    window.open(formLink, "_blank");
    setSubmitted(true);
  }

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
            <Link href="/leaderboard" className="transition hover:text-red-500">
              Leaderboard
            </Link>
            <Link href="/" className="transition hover:text-red-500">
              Home
            </Link>
          </div>
        </nav>

        <div className="mx-auto max-w-4xl">
          <p className="mb-4 text-2xl tracking-[0.35em] text-red-500">
            BETA FEEDBACK
          </p>

          <h1 className="mb-6 text-7xl tracking-widest md:text-8xl">
            Help Build Mystic Cinema
          </h1>

          <p className="mb-10 max-w-2xl font-sans text-xl leading-8 text-gray-300">
            This is the first version of Mystic Cinema. Your opinion genuinely
            helps shape what the game becomes next.
          </p>

          <div className="rounded-2xl border border-red-900/50 bg-zinc-950 p-8 shadow-[0_0_35px_rgba(220,38,38,0.15)]">
            <h2 className="mb-4 text-4xl tracking-widest text-red-500">
              Quick Rating
            </h2>

            <p className="mb-4 font-sans text-gray-300">
              How would you rate Mystic Cinema so far?
            </p>

            <div className="mb-8 flex gap-3 text-5xl">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="transition hover:scale-110"
                >
                  {star <= (hoverRating || rating) ? "★" : "☆"}
                </button>
              ))}
            </div>

            <label className="mb-3 block text-3xl tracking-widest text-white">
              Quick Thoughts
            </label>

            <textarea
              value={thoughts}
              onChange={(e) => setThoughts(e.target.value)}
              placeholder="What did you like? What confused you? What would you change?"
              className="mb-8 h-40 w-full rounded-xl border border-zinc-800 bg-black p-5 font-sans text-white outline-none transition placeholder:text-gray-600 focus:border-red-600"
            />

            <label className="mb-3 block text-3xl tracking-widest text-white">
              Feature Request
            </label>

            <textarea
              value={featureRequest}
              onChange={(e) => setFeatureRequest(e.target.value)}
              placeholder="If you could add one thing to Mystic Cinema, what would it be?"
              className="mb-8 h-32 w-full rounded-xl border border-zinc-800 bg-black p-5 font-sans text-white outline-none transition placeholder:text-gray-600 focus:border-red-600"
            />

            <button
              onClick={handleSubmit}
              className="rounded-lg border border-red-500 bg-red-600 px-10 py-4 text-2xl tracking-widest text-white shadow-[0_0_25px_rgba(220,38,38,0.55)] transition hover:bg-red-700"
            >
              {submitted ? "Open Form Again" : "Submit Feedback"}
            </button>

            {submitted && (
              <p className="mt-5 font-sans text-green-400">
                Your feedback was loaded into the Google Form. Click submit on
                the Google Form tab to officially save it.
              </p>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}