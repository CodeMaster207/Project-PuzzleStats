"use client"

import { useEffect, useState } from "react"
import { Icon } from "./Icon"
import { useAccounts } from "./AccountsProvider"
import { AddAccountForm } from "./AddAccountForm"
import { LichessIcon } from "./LichessIcon"
import { btnGhost } from "./ui"

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const [adding, setAdding] = useState(false)
  const { ready, accounts, active, select, unlink } = useAccounts()
  useEffect(() => {
    if (localStorage.getItem("sidebar-collapsed") === "1") setCollapsed(true)
  }, [])
  const toggle = () =>
    setCollapsed((c) => {
      localStorage.setItem("sidebar-collapsed", c ? "0" : "1")
      return !c
    })

  return (
    <aside
      className={`sticky top-0 flex h-screen shrink-0 flex-col overflow-y-auto border-r-2 border-ash-300 bg-ash-100 p-4 transition-[width] duration-200 ${collapsed ? "w-20" : "w-64"}`}
    >
      <div className={`mb-8 flex items-center pt-2 ${collapsed ? "flex-col gap-3" : "justify-between gap-2 px-2"}`}>
        <div className="flex items-center gap-2 border-b-4 border-ember-500 pb-1.5">
          <img src="/logo.png" alt="PuzzleStats logo" width={32} height={32} className="block size-8 rounded-lg" style={{ imageRendering: "pixelated" }} />
          {!collapsed && <span className="text-xl font-extrabold">PuzzleStats</span>}
        </div>
        <button
          type="button"
          onClick={toggle}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!collapsed}
          className="grid size-8 place-items-center rounded-lg text-ash-700 hover:bg-ash-200"
        >
          <Icon name={collapsed ? "right" : "left"} />
        </button>
      </div>

      <nav className="flex flex-col gap-1">
        {!collapsed && <p className="mb-1 px-3 text-xs font-extrabold uppercase tracking-wide text-ash-400">Accounts</p>}
        {ready && accounts.length === 0 && !collapsed && (
          <p className="px-3 text-xs font-semibold text-ash-500">No accounts yet. Add your Lichess username to start.</p>
        )}
        {accounts.map((a) => {
          const isActive = a.id === active?.id
          return (
            <div key={a.id} className="group relative">
              <button
                type="button"
                onClick={() => select(a.id)}
                aria-pressed={isActive}
                title={collapsed ? `${a.site}: ${a.username}` : undefined}
                className={`flex w-full items-center rounded-xl py-2.5 text-left font-bold transition ${collapsed ? "justify-center" : "gap-3 px-3 pr-9"} ${isActive ? "bg-white text-ash-900 shadow-[0_3px_0_0_var(--color-ash-900)]" : "text-ash-700 hover:bg-ash-200"}`}
              >
                <LichessIcon className="size-5 shrink-0" />
                {!collapsed && <span className="min-w-0 break-words">{a.username}</span>}
              </button>
              {!collapsed && (
                <button
                  type="button"
                  onClick={() => confirm(`Unlink ${a.username}?`) && unlink(a.id)}
                  aria-label={`Unlink ${a.username}`}
                  className="absolute right-2 top-1/2 grid size-6 -translate-y-1/2 place-items-center rounded-md text-ash-400 hover:bg-ash-200 hover:text-ember-600"
                >
                  <Icon name="x" className="size-4" />
                </button>
              )}
            </div>
          )
        })}
        {adding && !collapsed ? (
          <AddAccountForm onDone={() => setAdding(false)} />
        ) : (
          <button
            type="button"
            onClick={() => {
              setCollapsed(false)
              setAdding(true)
            }}
            className={`${btnGhost} mt-2 !py-1.5 text-sm`}
          >
            <Icon name="plus" className="size-4" />
            {!collapsed && "Add Account"}
          </button>
        )}
      </nav>

      <div className={`mt-auto shrink-0 rounded-xl bg-white text-sm ${collapsed ? "p-2" : "p-3"}`}>
        {!collapsed ? (
          <p className="text-xs font-semibold text-ash-500">Accounts are saved in this browser only.</p>
        ) : (
          <Icon name="user" className="mx-auto size-4 text-ash-400" />
        )}
      </div>
    </aside>
  )
}
