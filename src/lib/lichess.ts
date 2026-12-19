export type LichessUser = { id: string; username: string; puzzleRating: number | null }

export const USERNAME_RE = /^[A-Za-z0-9_-]{2,30}$/

/** Looks a user up on Lichess's public API (no token needed). Throws an Error with a user-facing message. */
export async function fetchLichessUser(username: string): Promise<LichessUser> {
  if (!USERNAME_RE.test(username)) throw new Error("Usernames are 2 to 30 letters, numbers, - or _.")
  let res: Response
  try {
    res = await fetch(`https://lichess.org/api/user/${encodeURIComponent(username)}`, {
      headers: { Accept: "application/json" },
    })
  } catch {
    throw new Error("Could not reach Lichess. Check your connection and try again.")
  }
  if (res.status === 404) throw new Error(`No Lichess account named "${username}".`)
  if (res.status === 429) throw new Error("Lichess is rate limiting requests. Wait a minute and try again.")
  if (!res.ok) throw new Error(`Lichess returned an error (${res.status}).`)
  const data = await res.json()
  if (data.disabled || data.closed) throw new Error("That Lichess account is closed.")
  return { id: data.id, username: data.username, puzzleRating: data.perfs?.puzzle?.rating ?? null }
}
