import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mylconstructions.com"),

  title: {
    default: "MYL Construction | Construction Company in Jaffna, Sri Lanka",
    template: "%s | MYL Construction",
  },

  description:
    "MYL Construction is a leading construction company in Jaffna, Sri Lanka specializing in residential, commercial, industrial construction, architectural design, renovations, and project management.",

  keywords: [
    "construction company jaffna",
    "builders in jaffna",
    "house construction sri lanka",
    "civil engineering jaffna",
    "commercial construction sri lanka",
    "renovation services jaffna",
    "architectural design sri lanka",
    "construction company sri lanka",
    "myl construction",
  ],

  authors: [{ name: "MYL Construction" }],
  creator: "MYL Construction",
  publisher: "MYL Construction",

  alternates: {
    canonical: "https://mylconstructions.com",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://mylconstructions.com",
    siteName: "MYL Construction",
    title: "MYL Construction | Construction Company in Jaffna",
    description:
      "Professional construction services in Jaffna and across Sri Lanka.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "MYL Construction",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "MYL Construction",
    description: "Leading construction company in Jaffna, Sri Lanka.",
    images: ["/images/og-image.jpg"],
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/images/Logo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <SmoothScrollProvider>
            <Navbar />

            <main className="flex-grow pt-14 sm:pt-16">{children}</main>

            <Footer />
          </SmoothScrollProvider>
        </ThemeProvider>

        {/* ✅ SEO STRUCTURED DATA (GOOGLE RICH RESULTS) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["LocalBusiness", "ConstructionBusiness"],

              name: "MYL Construction",
              url: "https://mylconstructions.com",

              logo: "https://mylconstructions.com/images/Logo.png",
              image: "https://mylconstructions.com/images/og-image.jpg",

              telephone: "+94764550633",
              email: "mylconstruction245@@gmail.com",

              address: {
                "@type": "PostalAddress",
                streetAddress: "Your Street Address",
                addressLocality: "Jaffna",
                addressRegion: "Northern Province",
                postalCode: "40000",
                addressCountry: "LK",
              },

              areaServed: [
                "Jaffna",
                "Kilinochchi",
                "Vavuniya",
                "Mullaitivu",
                "Sri Lanka",
              ],

              priceRange: "$$$",

              // sameAs: [
              //   "https://facebook.com/yourpage",
              //   "https://linkedin.com/company/yourcompany",
              // ],
            }),
          }}
        />
      </body>
    </html>
  );
}
