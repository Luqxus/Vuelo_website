import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vuelo: every boarding pass and flight in one place",
  description: "Vuelo keeps your boarding passes, follows your flights, finds fares and locks your passports in an encrypted vault.",
  icons: { icon: "/logo.svg" },
};

// Runs before the first paint. If the app's script is slow or never arrives, the timeout shows the page and marks it
// late, so that a page already being read is not hidden again to animate it.
const holdAnimatedPage = `if(!matchMedia("(prefers-reduced-motion: reduce)").matches){var c=document.documentElement.classList;c.add("anim-pending");setTimeout(function(){if(c.contains("anim-pending")&&document.querySelector(".home")){window.animLate=true}c.remove("anim-pending")},3000)}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: holdAnimatedPage }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
