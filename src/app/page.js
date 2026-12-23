
"use client";
import { menu } from "@/content_file/headerMenu";
import Link from "next/link";
import Image from "next/image";
import axios from "axios";

const Home = () => {

  return (
    <div className="min-h-svh flex flex-col">

      {/* Header */}
      {/* <header className="bg-gray-900 w-full px-3 py-3 flex flex-col items-center gap-3 sm:flex-row sm:justify-between sm:px-5">

        <div className="text-white font-bold text-lg text-center sm:text-xl md:text-2xl">
          P.P. SAVANI VIDHYAMANDIR
        </div>

        <nav className="w-full flex flex-wrap justify-center items-center gap-1 sm:w-auto">
          {menu.map((item, index) => (
            <Link
              href={item.path}
              key={index}
              className="bg-amber-500 p-2 text-xs font-bold sm:text-sm"
            >
              {item.name}
            </Link>
          ))}
        </nav>

      </header> */}

      {/* Hero Section */}
      <main className="relative flex-1 min-h-[500px] w-full bg-[url('/Images/bgImage.png')] bg-cover bg-center bg-no-repeat">
        <div className="flex justify-end">
          <Link href="/form">
            <button className="absolute bg-yellow-300 p-2 rounded-[5px] top-3 right-3 z-20 color-animation">
              form Fillup
            </button>
          </Link>
        </div>
        <div className="absolute inset-0 bg-black/60 flex flex-col justify-between items-center text-center text-amber-50 px-3 py-10">
          <div className="flex h-40 w-40 items-center justify-center">
            <Image
              src="/Images/logo.png"
              alt="School Logo"
              width={500}
              height={500}
              className="h-full w-full object-contain"
            />
          </div>

          {/* Main Heading */}
          <div className="mt-[-100px] font-semibold leading-tight">
            <p className="text-3xl sm:text-4xl md:text-5xl">
              WELCOME
            </p>

            <p className="text-2xl sm:text-3xl md:text-4xl my-2">
              To
            </p>

            <p className="text-2xl sm:text-4xl md:text-5xl">
              P.P. SAVANI VIDHYAMANDIR
            </p>

            <p className="text-xl sm:text-3xl md:text-4xl mt-4">
              TAPI TALENT SEARCH EXAMINATION 2027
            </p>
          </div>

          {/* Footer */}
          <div className="bg-gray-950/80 w-full py-3">
            <p className="text-sm sm:text-base">
              Developed by VayuSoftwares
            </p>
          </div>

        </div>
      </main>
    </div>
  );
};

export default Home;
