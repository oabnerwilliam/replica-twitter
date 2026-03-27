import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { cn } from "../lib/utils"
import { TanstackQueryProvider } from "../providers/query-client-provider"
import { Container } from "../components/Container"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

export const metadata: Metadata = {
  title: "Replica Twitter",
  description: "Replica Twitter",
  openGraph: {
    title: "Replica Twitter",
    description: "Replica Twitter",
    url: "https://replica-twitter.vercel.app",
    siteName: "Replica Twitter",
    locale: "pt-BR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={cn("font-sans", inter.variable)}>
      <body className="antialiased">
        <TanstackQueryProvider>
          <Container>{children}</Container>
        </TanstackQueryProvider>
      </body>
    </html>
  )
}
