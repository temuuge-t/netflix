"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import Header from "../componenets/Header";
import Footer from "../componenets/Footer";
import { useSearchParams } from "next/navigation";
import { getAllMovies } from "../services/movieService";
import Link from "next/link";

interface MovieType {
  id: number;
  title: string;
  backdrop_path: string;
  poster_path: string;
  overview: string;
}

function Page() {
  const [movies, setMovies] = useState<MovieType[]>([]);
  const searchParams = useSearchParams();
  const query = searchParams.get("query") || "";
  const IMAGE_BASE_URL = process.env.NEXT_PUBLIC_IMAGE_PATH;

  useEffect(() => {
    async function fetchMovies() {
      try {
        const data = await getAllMovies();
        if (data && data.results) {
          setMovies(data.results);
        } else {
          console.error("No results returned:", data);
          setMovies([]);
        }
      } catch (err) {
        console.error("Failed to fetch movies:", err);
        setMovies([]);
      }
    }
    fetchMovies();
  }, []);

  const searchFilter = (array: MovieType[]) => {
    return array.filter((e) =>
      e.title.toLowerCase().includes(query.toLocaleLowerCase())
    );
  };

  const filteredMovies = searchFilter(movies);

  return (
    <div className="bg-black text-white min-h-screen">
      <Header />
      <div className="w-full h-20"></div>
      <main className="w-full p-8">
        {query ? (
          <div>
            <p className="text-lg">
              Showing results for:{" "}
              <span className="font-bold text-2xl">{query}</span>
            </p>
            <div className="grid grid-cols-6 space-x-8 w-full mt-12">
              {filteredMovies.map((movie: MovieType) => (
                <Link key={movie.id} href={`/movie/${movie.id}`}>
                  <div className="flex-shrink-0 cursor-pointer transform hover:scale-105 transition duration-300 w-44"></div>
                  <Image
                    src={`${IMAGE_BASE_URL}${movie.poster_path}`}
                    alt={movie.title}
                    width={300}
                    height={320}
                    className="rounded-lg w-full h-80 object-cover"
                  />
                  <h3 className="text-lg font-semibold mt-2">{movie.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        ) : (
          <p>Start searching</p>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default Page;
