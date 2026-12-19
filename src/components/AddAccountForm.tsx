"use client"

import { useState } from "react"
import { useAccounts } from "./AccountsProvider"
import { btnGhost, btnPrimary } from "./ui"

export function AddAccountForm({ onDone }: { onDone: () => void }) {
  const { link } = useAccounts()
  const [username, setUsername] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError(null)
    try {
      await link(username)
      onDone()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} className="mt-2 flex flex-col gap-2 rounded-xl bg-white p-3">
      <label className="text-xs font-extrabold uppercase tracking-wide text-ash-400" htmlFor="lichess-username">
        Lichess username
      </label>
      <input
        id="lichess-username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        autoFocus
        autoComplete="off"
        spellCheck={false}
        className="w-full text-sm"
      />
      {error && <p role="alert" className="text-xs font-semibold text-ember-600">{error}</p>}
      <div className="flex gap-2">
        <button type="submit" disabled={busy || !username.trim()} className={`${btnPrimary} !px-3 !py-1.5 text-sm`}>
          {busy ? "Checking..." : "Link"}
        </button>
        <button type="button" onClick={onDone} className={`${btnGhost} !px-3 !py-1.5 text-sm`}>
          Cancel
        </button>
      </div>
    </form>
  )
}
