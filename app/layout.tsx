import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Mono, DM_Sans } from "next/font/google";
import { CustomCursor } from "@/components/CustomCursor";
import { ThemeProvider } from "@/components/ThemeProvider";
import "@/styles/globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-annotation",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://parmitha-vangapandu.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Parmitha Vangapandu - AI Safety, Agentic Memory & Clinical NLP",
  description:
    "Personal research portfolio of Parmitha Vangapandu, fourth-year CS undergraduate at IIIT Dharwad focused on AI safety evaluation, human-centred & responsible AI, clinical NLP, and long-horizon agentic memory.",
  keywords: [
    "Parmitha Vangapandu",
    "AI Safety",
    "Responsible AI",
    "Agentic Memory",
    "Clinical NLP",
    "Federated Learning",
    "IIIT Dharwad",
    "Research Portfolio",
  ],
  authors: [{ name: "Parmitha Vangapandu" }],
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Parmitha Vangapandu | Research Portfolio",
    description:
      "AI safety evaluation, human-centred & responsible AI, clinical NLP, and long-horizon LLM-agent memory.",
    siteName: "Parmitha Vangapandu",
  },
  twitter: {
    card: "summary_large_image",
    title: "Parmitha Vangapandu | Research Portfolio",
    description:
      "AI safety evaluation, human-centred & responsible AI, clinical NLP, and long-horizon LLM-agent memory.",
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('parmitha-portfolio-theme');
    if (saved === 'light') {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${cormorant.variable} ${dmSans.variable} ${dmMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="paper-grain min-h-screen antialiased">
        <ThemeProvider>
          <CustomCursor />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
