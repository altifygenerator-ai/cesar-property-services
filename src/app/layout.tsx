import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tree Removal & Storm Cleanup in Central Arkansas | Cesar Aguirre",
  description:
    "Tree removal, storm damage cleanup, firewood delivery, chimney sweep, and property services in Central Arkansas. Fast local service and free quotes.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}