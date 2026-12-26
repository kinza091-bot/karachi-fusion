import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Karachi Fusion",
  description: "Burgers, Wraps, Rolls, Fries And More",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#111", color: "white", fontFamily: "sans-serif" }}>
        <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "15px 30px", background: "#000", position: "sticky", top: 0, zIndex: 100 }}>
          <Link href="/" style={{ color: "#ff9900", fontWeight: "bold", fontSize: "22px", textDecoration: "none" }}>🍔 Karachi Fusion</Link>
          <nav style={{ display: "flex", gap: "25px" }}>
            <Link href="/" style={{ color: "white", textDecoration: "none" }}>Home</Link>
            <Link href="/menu" style={{ color: "white", textDecoration: "none" }}>Menu</Link>
            <Link href="/contact" style={{ color: "white", textDecoration: "none" }}>Contact</Link>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}