import type { Metadata } from "next";
import "./globals.css";
import { QuizProvider } from "./context/QuizContext";

export const metadata: Metadata = {
  title: "Hair Care Quiz",
  description: "Find your perfect hair care routine",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <QuizProvider>{children}</QuizProvider>
      </body>
    </html>
  );
}
