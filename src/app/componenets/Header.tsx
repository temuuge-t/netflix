"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";

function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryFromURL = searchParams.get("query") || "";
  const [search, setSearch] = useState(queryFromURL);
  const [scrolled, setScrolled] = useState(false);
  const [searchBtn, setSearchBtn] = useState(pathname === "/search");

  useEffect(() => {
    if (queryFromURL !== null) {
      setSearch(queryFromURL);
    }
  }, [queryFromURL]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (search.trim() === "") {
        if (pathname !== "/") router.push("/");
      } else {
        if (pathname === "/search") {
          router.replace(`/search?query=${encodeURIComponent(search)}`);
        } else {
          router.push(`/search?query=${encodeURIComponent(search)}`);
        }
      }
    }, 700);

    return () => clearTimeout(timeout);
  }, [search, pathname, router]);

  return (
    <header
      className={`flex items-center justify-between py-6 px-12 fixed w-full top-0 z-10 transition-all ease-in-out delay-100 duration-300 ${
        scrolled ? "bg-black" : ""
      }`}
    >
      <div className="flex items-center">
        <Link href="/">
          {" "}
          <Image src="/logo.png" width={96} height={96} alt="Logo" />
        </Link>
        <nav className="ml-10">
          <ul className="flex space-x-6 text-sm">
            <li>
              <Link
                href="/"
                className={` transition-all ${
                  pathname == "/"
                    ? "font-bold disabled cursor-default select-none"
                    : ""
                }`}
              >
                Нүүр хуудас
              </Link>
            </li>
            <li>
              <Link href="/" className="hover:text-gray-300 transition-all">
                Кино сан
              </Link>
            </li>
            <li>
              <Link href="/" className="hover:text-gray-300 transition-all">
                ТВ шоу
              </Link>
            </li>
            <li>
              <Link href="/" className="hover:text-gray-300 transition-all">
                Миний жагсаалт
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="flex items-center justify-center">
        <button
          onClick={() => setSearchBtn(!searchBtn)}
          className={`size-6 transitional-all duration-300 absolute z-10 ease-in-out focus:outline-none ${
            searchBtn == true ? "right-56" : "right-12"
          }`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="currentColor"
            className="size-6"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
            />
          </svg>
        </button>
        <input
          type="search"
          placeholder="Search for movies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={`border border-white bg-black py-2 transition-all duration-300 ease-in-out focus:outline-none text-sm ${
            searchBtn == true ? "w-52 pl-10 pr-0" : "w-0 border-none"
          }`}
        ></input>
      </div>
    </header>
  );
}

export default Header;
