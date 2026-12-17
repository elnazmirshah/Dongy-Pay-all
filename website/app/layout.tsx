import type { Metadata } from "next";
import { Inter, Nunito_Sans } from "next/font/google";
import { Providers } from "./_providers";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-nunito-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dongypay.com"),
  title: "DongyPay | Split before payment",
  description:
    "Dongy is a dedicated split-before-payment platform for group dining. Guests scan, split, and pay their share directly — faster tables, fewer errors, more tips.",
  openGraph: {
    title: "Dongy — Split the Bill Before Payment",
    description:
      "Invite-only waitlist. A proposed six-month pilot for selected restaurants and cafés.",
    url: "/",
    type: "website",
    siteName: "DongyPay",
    images: [{ url: "/brand/og-image.png", width: 1200, height: 630, alt: "Dongy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dongy — Split the Bill Before Payment",
    description:
      "Invite-only waitlist. A proposed six-month pilot for selected restaurants and cafés.",
    images: ["/brand/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/brand/dongy-icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: "/apple-icon.png",
  },

};

const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem('dongy-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = (stored === "dark" || stored === "light") ? stored : (prefersDark ? 'dark' : 'light');
    if (theme === 'dark') document.documentElement.classList.add('dark');
    var lang = localStorage.getItem('dongy-lang');
    if (lang === 'NL' || lang === 'EN') document.documentElement.lang = lang.toLowerCase();
  } catch (_) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning lang="en" className={`${inter.variable} ${nunitoSans.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
