import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import { WishlistProvider } from "./providers/wishlist-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Wishful Linking | Wish it. Share it. Celebrate together.",
    template: "%s | Wishful Linking", // applies to per-page titles
  },
  description:
    "Create and share your wishlist with friends and family effortlessly. Perfect for birthdays, holidays, and special occasions.",
  keywords: [
    "wishlist app",
    "gift ideas",
    "share wishlist",
    "holiday wishlist",
    "gift registry",
    "Wishful Linking",
    "Mejuri",
    "Mejuri Wishlist",
    "jewelry",
    "jewelry wishlist",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <WishlistProvider>
          {children}
          <Toaster
            position="bottom-center"
            toastOptions={{
              style: {
                background: "#333",
                color: "#fff",
                borderRadius: "8px",
              },
              success: { iconTheme: { primary: "#00c853", secondary: "#fff" } },
              error: { iconTheme: { primary: "#d32f2f", secondary: "#fff" } },
            }}
          />
        </WishlistProvider>
      </body>
    </html>
  );
}
