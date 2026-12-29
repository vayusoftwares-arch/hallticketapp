"use client";

import Link from "next/link";
import Image from "next/image";

const Home = () => {
  return (
    <div className="min-h-dvh w-full overflow-y-auto overflow-x-hidden flex flex-col bg-[url('/Images/bgImage.png')] bg-cover bg-center bg-no-repeat">

      {/* Red Marquee Banner */}
      <div className="relative w-full h-10 bg-red-600 text-white overflow-hidden shrink-0 flex items-center">
        <span className="animate-marquee-edge whitespace-nowrap font-semibold text-sm sm:text-base will-change-transform">
          📢 તાપી જિલ્લાની સૌથી મોટી પરીક્ષાનું મહાઆયોજન! 📢 &nbsp;&nbsp;&nbsp;
          🎓 તૈયાર થઈ જાઓ એક ભવ્ય શૈક્ષણિક સ્પર્ધા માટે! &nbsp;&nbsp;&nbsp;
          PP SAVANI VIDHYAMANDIR લઈને આવી રહ્યું છે તાપી જિલ્લાની સૌથી મોટી પરીક્ષા! &nbsp;&nbsp;&nbsp;
          📅 તારીખ: 31 જાન્યુઆરી, 2027 &nbsp;&nbsp;&nbsp;
          ✨ તમારી પ્રતિભા સાબિત કરવાની સુવર્ણ તક! ✨ જ્ઞાન, આત્મવિશ્વાસ અને સફળતા તરફનું એક નવું પગલું! &nbsp;&nbsp;&nbsp;
          📞 વધુ માહિતી અને કોઈપણ પૂછપરછ માટે સંપર્ક કરો: 9867775626 &nbsp;&nbsp;&nbsp;
          🚀 તો રાહ શેની જુઓ છો? તૈયાર થઈ જાઓ આ ભવ્ય પરીક્ષાનો ભાગ બનવા માટે! &nbsp;&nbsp;&nbsp;
          PP SAVANI VIDHYAMANDIR — તમારા ઉજ્જવળ ભવિષ્યની શરૂઆત અહીંથી!
        </span>
      </div>

      {/* Hero Image - Mobile */}
      <div className="block sm:hidden w-full shrink-0">
        <Image
          src="/Images/hero.png"
          alt="Mobile Hero"
          width={768}
          height={300}
          priority
          className="w-full h-auto"
        />
      </div>

      {/* Hero Image - Desktop */}
      <div className="hidden sm:block w-full h-[220px] md:h-[250px] lg:h-[280px] shrink-0 overflow-hidden">
        <Image
          src="/Images/hero.png"
          alt="Desktop Hero"
          width={1920}
          height={450}
          priority
          className="w-full h-full object-fill"
        />
      </div>

      {/* Main Content */}
      <main className="flex-1 w-full bg-black/60 flex flex-col items-center justify-between text-center text-amber-50 px-3 pt-2 pb-0">

        <div className="flex flex-col items-center justify-center my-auto">

          {/* School Logo */}
          <div className="flex h-28 w-28 sm:h-36 sm:w-36 md:h-40 md:w-40 shrink-0 items-center justify-center">
            <Image
              src="/Images/logo.png"
              alt="School Logo"
              width={500}
              height={500}
              className="h-full w-full object-contain"
            />
          </div>

          {/* Form Fillup Button */}
          <div className="mt-2 shrink-0">
            <Link
              href="/form"
              className="inline-block bg-yellow-300 text-black font-semibold p-2 rounded-[5px] z-20 color-animation cursor-pointer"
            >
              FORM FILLUP /ફોર્મ ભરો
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

        {/* Footer */}
        <footer className="bg-gray-950/80 w-full p-3 shrink-0">
          <p className="text-sm sm:text-base">
            Developed by VayuSoftwares Contact:-9867775626
          </p>
        </footer>

      </main>

      {/* Marquee Animation */}
      <style>{`
        @keyframes marqueeEdge {
          0% {
            transform: translateX(100vw);
          }
          100% {
            transform: translateX(-100%);
          }
        }

        .animate-marquee-edge {
          display: inline-block;
          animation: marqueeEdge 45s linear infinite;
        }

        .animate-marquee-edge:hover {
          animation-play-state: paused;
        }
      `}</style>

    </div>
  );
};

export default Home;