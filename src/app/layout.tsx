import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Our Sundays | Women's Community Events Brighton & Hove",
  description: "Join a welcoming community of women in Brighton & Hove. Discover events, make new friends, try new things, and step out of your comfort zone together.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-white text-black">
        <main className="min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
