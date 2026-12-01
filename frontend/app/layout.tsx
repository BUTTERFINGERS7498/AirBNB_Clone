import type { Metadata } from "next";
import { ToastProvider } from "@/components/ToastProvider";
import { WishlistProvider } from "@/components/WishlistState";
import "./globals.css";
import "./pixel-search.css";
import "./pixel-home.css";
import "./pixel-listing.css";

export const metadata: Metadata = {
  title: "Airbnb | Holiday rentals, cabins, beach houses & more",
  description: "Airbnb India clone — English (IN), ₹ INR",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body className="min-h-screen flex flex-col">
        <ToastProvider>
          <WishlistProvider>{children}</WishlistProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
