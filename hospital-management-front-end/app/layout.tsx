import type { Metadata } from "next";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ThemeProvider } from "../components/theme-provider";
import { Toaster } from "../components/ui/Toast";

export const metadata: Metadata = {
  title: "Balaka Pharmacy",
  description: "Advanced healthcare management solutions",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-page text-t1 antialiased">
        <ThemeProvider>
          <Toaster>
            <Header />
            <main className="min-h-screen">{children}</main>
            <Footer />
          </Toaster>
        </ThemeProvider>
      </body>
    </html>
  );
}