import type { Metadata } from "next";
import "./globals.css";
import Header from "@/src/components/Header/page";
import Footer from "@/src/components/Footer/page";


export const metadata: Metadata = {
  title: "The first Next App",
  description: "Today we learn Next JS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`antialiased min-h-screen flex flex-col`}
      >
        <header>
          <Header />
        </header>

        <main className="grow">
          {children}
        </main>

        <footer>
          <Footer />
        </footer>

      </body>
    </html>
  );
}
