import { CURRENT_USER } from "@/lib/users"
import { Post } from "@/types/social"
import { create } from "zustand"
import { persist } from "zustand/middleware"

type SocialStore = {
    posts: Post[]
    publish:(imageSrc: string, caption: string) => void
    toggleLike:(postId: string) => void
    addComment:(postId:string, text:string)=>void
    removePost:(postId:string)=>void
}

export const useSocialStore =create<SocialStore>()(
    persist(
        (set)=>({
            posts: [],
            publish:(imageSrc, caption)=>{
                set(s => (
                    {posts: [
                        {
                            id: crypto.randomUUID(),
                            userId: CURRENT_USER.id,
                            imageSrc,
                            caption,
                            likedBy: [],
                            comments: [],
                            createdAt: Date.now()
                        },
                        ...s.posts
                    ]}
                ))
            },
            toggleLike:(postId) =>{
                set(s => ({
                    posts: s.posts.map(p =>
                         p.id !== postId ? p
                          :{
                            ...p,
                            likedBy: p.likedBy.includes(CURRENT_USER.id) ? 
                            p.likedBy.filter(id => id !== CURRENT_USER.id) :
                            [...p.likedBy, CURRENT_USER.id]
                          })
                }))
            },
            addComment:(postId, text) => set(s => ({
                posts: s.posts.map(p => p.id !== postId ? p 
                    : {
                        ...p,
                        comments: [
                            {
                            id: crypto.randomUUID(),
                                userId: CURRENT_USER.id,
                                text,
                                createdAt: Date.now()
                            },
                            ...p.comments
                        ]
                    }
                )
            })),
            removePost:(postId) => set(s => ({
                posts: s.posts.filter(p => p.id !== postId)
            }))

        }),
        {name: 'pixelstudio-social-store'}
    )
)