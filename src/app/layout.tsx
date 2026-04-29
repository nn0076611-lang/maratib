import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "TravelMint",
  description: "Travel Landing Page",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* Navbar */}
        <nav className="absolute w-full text-white p-4 flex justify-between z-10">
          <h1 className="text-xl font-bold">TravelMint</h1>

          <div className="space-x-6">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </nav>

        {children}

        {/* Footer */}
        <footer className="bg-black text-white text-center p-4 mt-10">
          © 2026 TravelMint
        </footer>
      </body>
    </html>
  );
}