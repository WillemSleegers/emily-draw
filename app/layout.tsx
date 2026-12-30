import type { Metadata, Viewport } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Kleurtje",
  description: "Een kleurboek voor kinderen",
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="nl" className="overflow-hidden">
      <body className="antialiased overflow-hidden">
        <div className="h-dvh overflow-hidden">{children}</div>
      </body>
    </html>
  )
}
