"use client"

import { useAccounts } from "./AccountsProvider"

export function AccountHeader() {
  const { ready, active } = useAccounts()
  if (!ready) return <div className="mb-4 h-7" />
  return (
    <div className="mb-4 flex items-center justify-between">
      <h2 className="text-lg font-extrabold">{active ? active.username : "No account linked"}</h2>
      <span className="text-sm font-bold text-ash-500">
        {active ? `Puzzle rating: ${active.puzzleRating ?? "unrated"}` : "Add an account in the sidebar"}
      </span>
    </div>
  )
}
