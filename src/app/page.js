"use client";
import Link from "next/link";
import Image from "next/image";

const Home = () => {
  return (
    <div className="h-dvh w-full overflow-hidden flex flex-col bg-[url('/Images/bgImage.png')] bg-cover bg-center bg-no-repeat">
      {/* Main Content */}
      <main className="flex-1 min-h-0 w-full bg-black/60 flex flex-col items-center justify-between text-center text-amber-50 px-3 pt-4 pb-0">
        <div className="flex flex-col items-center justify-center my-auto">
          {/* Same Logo Size */}
          <div className="flex h-40 w-40 shrink-0 items-center justify-center">
            <Image
              src="/Images/logo.png"
              alt="School Logo"
              width={500}
              height={500}
              className="h-full w-full object-contain"
            />
          </div>

          {/* Same Button Size */}
          <div className="mt-2 shrink-0">
            <Link href="/form">
              <button className="bg-yellow-300 text-black font-semibold p-2 rounded-[5px] z-20 color-animation cursor-pointer">
                form Fillup /ફોર્મ ભરો
              </button>
            </Link>
          </div>

          {/* Main Heading */}
          <div className="font-semibold leading-tight mt-[10px]">
            <p className="text-2xl sm:text-4xl md:text-5xl">
              WELCOME
            </p>

            <p className="text-lg sm:text-3xl md:text-4xl my-1">
              To
            </p>

            <p className="text-xl sm:text-4xl md:text-5xl">
              P.P. SAVANI VIDHYAMANDIR
            </p>

            <p className="text-base sm:text-3xl md:text-4xl mt-1">
              TAPI TALENT SEARCH EXAMINATION 2027
            </p>
          </div>
        </div>

        {/* Footer — Same screen bottom, no scroll */}
        <footer className="bg-gray-950/80 w-full p-3 shrink-0">
          <p className="text-sm sm:text-base">
            Developed by VayuSoftwares Contact:-9867775626
          </p>
        </footer>
      </main>
    </div>
  );
};

export default Home;