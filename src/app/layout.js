import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { menu } from "@/content_file/headerMenu";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://hallticketapp.vercel.app"),
  title: "P.P. Savani Vidhyamandir",
  description:
    "Tapi Talent Search Examination 2027 — Online registration, syllabus & hall ticket portal (Vyara).",
  icons: {
    icon: "/Images/logo12.jpg",
    shortcut: "/Images/logo12.jpg",
    apple: "/Images/logo12.jpg",
  },
  openGraph: {
    title: "P.P. Savani Vidhyamandir — Tapi Talent Search Examination",
    description:
      "Online registration, syllabus PDFs, and hall ticket download for P.P. Savani Vidhyamandir, Vyara.",
    url: "https://hallticketapp.vercel.app",
    siteName: "P.P. Savani Vidhyamandir",
    images: [
      {
        url: "/Images/logo12.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "P.P. Savani Vidhyamandir — Tapi Talent Search Examination",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "P.P. Savani Vidhyamandir — Tapi Talent Search Examination",
    description:
      "Online registration, syllabus PDFs, and hall ticket download for P.P. Savani Vidhyamandir, Vyara.",
    images: ["/Images/logo12.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="bg-gray-900 w-full px-3 py-3 flex flex-col items-center gap-3 sm:flex-row sm:justify-between sm:px-5">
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
        </header>
        {children}
      </body>
    </html>
  );
}