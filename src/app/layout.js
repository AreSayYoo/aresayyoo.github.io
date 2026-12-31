import { Geist, Geist_Mono } from "next/font/google";
import SiteNav from "../components/SiteNav";
import "./globals.css";

// GitHub Pages cannot set response headers. These meta tags are the
// available substitute. frame-ancestors, HSTS, X-Frame-Options,
// nosniff, and Permissions-Policy are ignored in meta tags.
//
// frame-src is now 'none' because the refreshed Projects page no longer
// embeds Figma or third-party site iframes. That keeps the policy stricter
// than the previous allowlist.
const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-src 'none'",
  "form-action 'self'",
  "upgrade-insecure-requests",
].join("; ");

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Matthew Arceo | AreSayYoo",
  description:
    "Portfolio for Matthew Arceo: full-stack projects, skills, and public GitHub work.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta httpEquiv="Content-Security-Policy" content={contentSecurityPolicy} />
        <meta name="referrer" content="strict-origin-when-cross-origin" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <SiteNav />
        <div className="page-shell">{children}</div>
        <footer className="site-footer">
          &copy; {new Date().getFullYear()} Matthew Arceo. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
