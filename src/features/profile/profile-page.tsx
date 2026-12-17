'use client'

import { useHydrated } from "@/hooks/use-hydrated"
import { CURRENT_USER } from "@/lib/users"
import { useSocialStore } from "@/store/socialStore"
import Link from "next/link"

export function ProfilePage() {
    const hydrated = useHydrated()
    const allPosts = useSocialStore(s => s.posts)
    
    if (!hydrated) return null


    const posts = allPosts.filter(p => p.userId === CURRENT_USER.id)
    const totalLikes = posts.reduce((acc, p) => acc + p.likedBy.length, 0)
    
    return (
    <main className="mx-auto w-full max-w-3xl space-y-6 p-4">
      <header className="flex items-center gap-4">
        <div className="flex size-16 items-center justify-center rounded-full bg-muted text-2xl font-medium">
          {CURRENT_USER.avatar}
        </div>
        <div>
          <h1 className="text-xl font-semibold">{CURRENT_USER.name}</h1>
          <p className="text-sm text-muted-foreground">
            {posts.length} posts · {totalLikes} likes
          </p>
        </div>
      </header>

      {posts.length === 0 ? (
        <div className="rounded-lg border border-dashed p-10 text-center">
          <p className="mb-2">You have not published anything yet.</p>
          <Link href="/" className="text-sm underline">
            Go to the editor
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-2">
          {posts.map((p) => (
            <Link key={p.id} href={`/feed#${p.id}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.imageSrc} alt={p.caption || 'Published photo'} className="aspect-square w-full rounded-md object-cover" />
            </Link>
          ))}
        </div>
      )}
    </main>
  )
}