'use client'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useSocialStore } from '@/store/socialStore'
import { CURRENT_USER, getUser } from '@/lib/users'
import type { Post } from '@/types/social'
import { Icons } from '@/components/shared/icons'

export function PostCard({ post }: { post: Post }) {
  const toggleLike = useSocialStore((s) => s.toggleLike)
  const addComment = useSocialStore((s) => s.addComment)
  const removePost = useSocialStore((s) => s.removePost)

  const [showComments, setShowComments] = useState(false)
  const [text, setText] = useState('')
  const [shareMsg, setShareMsg] = useState('')

  const author = getUser(post.userId)
  const liked = post.likedBy.includes(CURRENT_USER.id)

  const handleShare = async () => {
    const url = `${window.location.origin}/feed#${post.id}`
    if (navigator.share) {
      try {
        await navigator.share({ title: 'PixelStudio', text: post.caption, url })
        return
      } catch {
        // user cancelled: fall through to copy
      }
    }
    await navigator.clipboard.writeText(url)
    setShareMsg('Link copied')
    setTimeout(() => setShareMsg(''), 2000)
  }

  const submitComment = (e: React.FormEvent) => {
    e.preventDefault()
    const value = text.trim()
    if (!value) return
    addComment(post.id, value)
    setText('')
  }

  return (
    <article id={post.id} className="overflow-hidden rounded-lg border bg-card">
      <header className="flex items-center gap-3 p-3">
        <div className="flex size-8 items-center justify-center rounded-full bg-muted text-sm font-medium">
          {author.avatar}
        </div>
        <span className="text-sm font-medium">{author.name}</span>
        <span className="ml-auto text-xs text-muted-foreground">
          {new Date(post.createdAt).toLocaleDateString()}
        </span>
      </header>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={post.imageSrc} alt={post.caption || 'Published photo'} className="w-full" />

      <div className="space-y-2 p-3">
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="sm" onClick={() => toggleLike(post.id)}>
            <Icons.heart className={liked ? 'size-5 fill-red-500 text-red-500' : 'size-5'} />
            {post.likedBy.length}
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setShowComments((v) => !v)}>
            <Icons.messageCircle className="size-5" />
            {post.comments.length}
          </Button>
          <Button variant="ghost" size="sm" onClick={handleShare}>
            <Icons.share2 className="size-5" />
          </Button>
          {shareMsg && <span className="text-xs text-muted-foreground">{shareMsg}</span>}
          {post.userId === CURRENT_USER.id && (
            <Button variant="ghost" size="sm" className="ml-auto" onClick={() => removePost(post.id)}>
              <Icons.trash2 className="size-5" />
            </Button>
          )}
        </div>

        {post.caption && (
          <p className="text-sm">
            <span className="font-medium">{author.name}</span> {post.caption}
          </p>
        )}

        {showComments && (
          <div className="space-y-2 border-t pt-2">
            {post.comments.length === 0 && (
              <p className="text-sm text-muted-foreground">No comments yet</p>
            )}
            {post.comments.map((c) => (
              <p key={c.id} className="text-sm">
                <span className="font-medium">{getUser(c.userId).name}</span> {c.text}
              </p>
            ))}
            <form onSubmit={submitComment} className="flex gap-2">
              <Input placeholder="Add a comment..." value={text} onChange={(e) => setText(e.target.value)} />
              <Button type="submit" disabled={!text.trim()}>Post</Button>
            </form>
          </div>
        )}
      </div>
    </article>
  )
}