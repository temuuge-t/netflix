"use client";

import React, { use, useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/app/componenets/Header";
import Footer from "@/app/componenets/Footer";

interface MovieType {
  id: number;
  title: string;
  backdrop_path: string;
  poster_path: string;
  overview: string;
}

function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [movie, setMovie] = useState<MovieType | null>(null);
  const [showTrailer, setShowTrailer] = useState(false);

  useEffect(() => {
    if (id) {
      const fetchMovie = async () => {
        try {
          const res = await fetch(
            `https://api.themoviedb.org/3/movie/${id}?api_key=2ea05c2f444f6fe57492711ba6641efa`
          );
          const data = await res.json();
          console.log(data);
          setMovie(data);
        } catch (error) {
          console.log(error);
        }
      };
      fetchMovie();
    }
  }, [id]);

  if (!movie) return <div>Уншиж байна...</div>;

  return (
    <div className="bg-black text-white min-h-screen">
      <Header />
      <div
        className="relative w-full h-[500px] bg-cover bg-top mt-16"
        style={{
          backgroundImage: `url(https://image.tmdb.org/t/p/original/${movie.backdrop_path})`,
        }}
      >
        <div className="aboslute inset-0 bg-gradient-to-t from-black to-transparent p-8 flex flex-col justify-end h-full">
          <h1 className="text-5xl font-bold mb-4">{movie.title}</h1>
          <p className="text-lg max-w-xl">{movie.overview}</p>
          <div className="mt-4">
            <Link href={`/movie/${movie.id}`}>
              <button
                onClick={() => setShowTrailer(true)}
                className="bg-red-600 text-white px-6 py-2 rounded-lg text-lg font-semibold hover:bg-red-700"
              >
                Үзэх
              </button>
            </Link>
          </div>
        </div>
      </div>
      {showTrailer && (
        <div className="fixed inset-0 bg-black/50 backrop-blur-sm flex justify-center items-center z-50">
          <div className="relate w-3/4 h-3/4">
            <iframe
              width={"100%"}
              height={"100%"}
              src={`https://www.youtube.com/embed/8Bkq6CLTO-s?si=HW40AB3Jg3pQAJ-9`}
              title={movie.title}
              allowFullScreen
              className="rounded-lg"
            ></iframe>
            <button
              onClick={() => setShowTrailer(false)}
              className="absolute top-2 right-2 bg-red-600 text-white px-4 py-2 rounded-full"
            >
              X
            </button>
          </div>
        </div>
      )}
      <div className="p-8">
        <p className="w-2/3 text-justify opacity-65">
          Lionsgate has assembled a dream team for this Stephen King adaptation
          that transforms the simple act of walking into a dystopian nightmare.
          Directed by Francis Lawrence (multiple The Hunger Games movies, I Am
          Legend), and written by JT Mollner (Strange Darling), The Long Walk
          follows a group of teens as they attempt to survive a state-run
          contest where moving too slow might be the last thing you ever do.
          Newcomers Cooper Hoffman (Licorice Pizza) and David Jonsson (Alien:
          Romulus) lead up the teen ensemble, while Mark Hamill lends his
          talents to the sinister role of the Major. — Adrienne C.
        </p>
      </div>
      <Footer />
    </div>
  );
}

export default Page;
