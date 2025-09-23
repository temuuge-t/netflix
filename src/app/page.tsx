import Image from "next/image";
import Link from "next/link";
import Header from "./componenets/Header";
import { getAllMovies } from "./services/movieService";
import Footer from "./componenets/Footer";

interface MovieType {
  id: number;
  title: string;
  backdrop_path: string;
  poster_path: string;
  overview: string;
}

export default async function Home() {
  const movies = await getAllMovies();
  const featuredMovies = movies.results[0];
  const IMAGE_BASE_URL = process.env.NEXT_PUBLIC_IMAGE_PATH;

  return (
    <div className="bg-black text-white min-h-screen">
      <Header />
      {featuredMovies && (
        <div
          className="relative w-full h-[700px] bg-cover bg-top"
          style={{
            backgroundImage: `url(${IMAGE_BASE_URL}${featuredMovies.backdrop_path})`,
          }}
        >
          <div className="aboslute inset-0 bg-gradient-to-t from-black to-transparent p-8 flex flex-col justify-end h-full">
            <h1 className="text-5xl font-bold mb-4">{featuredMovies.title}</h1>
            <p className="text-lg max-w-xl">{featuredMovies.overview}</p>
            <div className="mt-4">
              <Link href={`/movie/${featuredMovies.id}`}>
                <button className="bg-red-600 text-white px-6 py-2 rounded-lg text-lg font-semibold hover:bg-red-700">
                  Тоглуул
                </button>
              </Link>
            </div>
          </div>
        </div>
      )}

      <div className="p-8">
        <h2 className="text-3px font-bold mb-6">Үзэлт ихтэй кино</h2>
        <div className="flex overflow-x-auto space-x-8 w-full">
          {movies.results.map((movie: MovieType) => (
            <Link key={movie.id} href={`/movie/${movie.id}`}>
              <div className="flex-shrink-0 cursor-pointer transform hover:scale-105 transition duration-300 w-44"></div>
              <Image
                src={`${IMAGE_BASE_URL}${movie.poster_path}`}
                alt={movie.title}
                width={500}
                height={320}
                className="rounded-lg w-full h-80 object-cover"
              />
              <h3 className="text-lg font-semibold mt-2">{movie.title}</h3>
            </Link>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
