import { Geist_Mono, Roboto } from "next/font/google"

import "../client/shared/styles/globals.css"
import { ThemeProvider } from "@/client/shared/context/theme-provider"
import { cn } from "@/client/shared/lib/utils"
import { Structor } from "@/client/modules/structor"

const roboto = Roboto({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        roboto.variable
      )}
    >
      <body className="min-h-screen">
        <ThemeProvider>
          <Structor>

          {children}
          </Structor>
          </ThemeProvider>
      </body>
    </html>
  )
}
