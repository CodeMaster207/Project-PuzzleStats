"use client"

import { createContext, useCallback, useContext, useEffect, useState } from "react"
import { fetchLichessUser } from "@/lib/lichess"

export type Account = { site: "Lichess"; id: string; username: string; puzzleRating: number | null }

type Ctx = {
  ready: boolean
  accounts: Account[]
  active: Account | null
  select: (id: string) => void
  link: (username: string) => Promise<void>
  unlink: (id: string) => void
}

const KEY = "puzzlestats-accounts"
const AccountsContext = createContext<Ctx | null>(null)

export function useAccounts() {
  const ctx = useContext(AccountsContext)
  if (!ctx) throw new Error("useAccounts must be used inside AccountsProvider")
  return ctx
}

export function AccountsProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false)
  const [accounts, setAccounts] = useState<Account[]>([])
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? "null")
      if (saved && Array.isArray(saved.accounts)) {
        setAccounts(saved.accounts)
        setActiveId(saved.activeId ?? saved.accounts[0]?.id ?? null)
      }
    } catch {
      // Corrupt saved data: start empty.
    }
    setReady(true)
  }, [])

  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify({ accounts, activeId }))
  }, [ready, accounts, activeId])

  const link = useCallback(async (username: string) => {
    const user = await fetchLichessUser(username.trim())
    const account: Account = { site: "Lichess", id: user.id, username: user.username, puzzleRating: user.puzzleRating }
    setAccounts((all) => (all.some((a) => a.id === account.id) ? all.map((a) => (a.id === account.id ? account : a)) : [...all, account]))
    setActiveId(account.id)
  }, [])

  const unlink = useCallback((id: string) => {
    setAccounts((all) => {
      const rest = all.filter((a) => a.id !== id)
      setActiveId((cur) => (cur === id ? (rest[0]?.id ?? null) : cur))
      return rest
    })
  }, [])

  const active = accounts.find((a) => a.id === activeId) ?? null
  return (
    <AccountsContext.Provider value={{ ready, accounts, active, select: setActiveId, link, unlink }}>
      {children}
    </AccountsContext.Provider>
  )
}
