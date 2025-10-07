import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "APP-SAEP",
  description: "APP-SAEP no NEXT",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
