import React from "react"
import type { Metadata } from "next"
import { Nunito } from "next/font/google"
import { AccountsProvider } from "@/components/AccountsProvider"
import { Sidebar } from "@/components/Sidebar"
import "./styles.css"

const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito" })

export const metadata: Metadata = {
  title: "PuzzleStats - track your chess puzzle progress",
  description: "A web app that tracks your progress in solving chess puzzles",
  icons: { icon: "/logo.png" },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${nunito.variable} min-h-screen font-sans antialiased`}>
        <AccountsProvider>
        <div className="flex min-h-screen">
          <Sidebar />
          <main className="min-w-0 flex-1 p-8">{children}</main>
        </div>
        </AccountsProvider>
      </body>
    </html>
  )
}
