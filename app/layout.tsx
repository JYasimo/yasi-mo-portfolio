import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yasi Mo — Data Scientist | AI & Automation | Brisbane, Australia",
  description:
    "Data Scientist specialising in machine learning, NLP, automation, and analytics. Building end-to-end data solutions that drive real business impact. Based in Brisbane, Australia.",
  keywords: [
    "Data Analyst",
    "Machine Learning",
    "Analytics",
    "Brisbane",
    "Python",
    "Power BI",
    "NLP",
    "SQL",
  ],
  authors: [{ name: "Yasi Mo" }],
  openGraph: {
    title: "Yasi Mo — Data Scientist | AI & Automation | Brisbane, Australia",
    description:
      "Building end-to-end data solutions that drive real business impact.",
    type: "website",
    locale: "en_AU",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yasi Mo — Data Scientist | AI & Automation | Brisbane, Australia",
    description: "Turning complex data into decisions that matter.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
