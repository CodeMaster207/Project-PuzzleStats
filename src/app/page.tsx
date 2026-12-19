import { AccountHeader } from "@/components/AccountHeader"
import { Icon } from "@/components/Icon"
import { Badge, PageTitle, btnGhost, card } from "@/components/ui"

// Sample data matching the wireframe. Replaced by real puzzle data once accounts are linked.
const puzzles = [{ code: "LRBtg", category: "General Theme", date: "19/12/2026", status: "Correct" as const }]

export default function StatsPage() {
  return (
    <>
      <PageTitle icon="chart" title="Stats" sub="Your puzzle progress" />

      <div className="grid gap-4 lg:grid-cols-3">
        <section className={`${card} p-5 lg:col-span-2`}>
          <AccountHeader />
          <table className="w-full text-left text-sm">
            <thead className="text-ash-500">
              <tr>
                <th className="py-2">Puzzle Code</th>
                <th>Category</th>
                <th>Date Solved</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {puzzles.map((p) => (
                <tr key={p.code} className="border-t-2 border-ash-100 font-semibold">
                  <td className="py-2">#{p.code}</td>
                  <td>{p.category}</td>
                  <td>{p.date}</td>
                  <td>
                    <Badge tone={p.status === "Correct" ? "ok" : "red"}>{p.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className={`${card} p-5`}>
          <div className="mb-3 grid aspect-[3/2] place-items-center rounded-xl bg-ash-100 text-sm font-semibold text-ash-400">
            Picture of the position setup
          </div>
          <h3 className="font-extrabold">Solutions</h3>
          <p className="text-sm text-ash-500">Select a puzzle to see its solutions.</p>
        </section>

        <section className={`${card} p-5 lg:col-span-3`}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm text-ash-500">Click the calendar to see which puzzle you practice on which day!</p>
              <p className="mt-3 flex items-center gap-2 font-extrabold">
                <Icon name="flame" className="size-5 text-ember-500" /> Current Streak: 3 days!
              </p>
              <p className="font-extrabold">Longest Streak: 3 days!</p>
            </div>
            <div className="grid h-24 min-w-64 flex-1 place-items-center rounded-xl bg-ash-100 text-sm font-semibold text-ash-400">
              Calendar goes here
            </div>
            <div className="flex flex-col gap-2">
              <button type="button" disabled className={btnGhost}>
                <Icon name="download" className="size-4" /> Export to Excel
              </button>
              <button type="button" disabled className={btnGhost}>
                <Icon name="download" className="size-4" /> Export to CSV
              </button>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
