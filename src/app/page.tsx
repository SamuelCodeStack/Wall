'use client';

import { PostForm } from "@/components/post-form"
import { WallPost } from "@/components/wall-post"

const SAMPLE_POSTS = [
  {
    author: {
      name: "Anna",
      email: "",
      location: "",
      avatar: ""
    },
    content: "Hey Sam, did you debug your coffee maker yet? Last cup tasted like JavaScript errors."
  },
  {
    author: {
      name: "Adelaida",
      email: "",
      location: "",
      avatar: ""
    },
    content: "Sam, Saw your last coding session—pretty sure you broke Stack Overflow again! 😅"
  },
  {
    author: {
      name: "Juho",
      email: "",
      location: "",
      avatar: ""
    },
    content: "Sam, are you still coding in pajamas or have you upgraded to full-time sweatpants mode?"
  },
  {
    author: {
      name: "Maija",
      email: "",
      location: "",
      avatar: ""
    },
    content: "Sam, rumor has it your computer has more Stickers than code running on it. Confirm?"
  },
  {
    author: {
      name: "Alex",
      email: "",
      location: "",
      avatar: ""
    },
    content: "Sam, rumor has it your computer has more Stickers than code running on it. Confirm?"
  },
  {
    author: {
      name: "Sheryl",
      email: "",
      location: "",
      avatar: ""
    },
    content: "Sam, when are we gonna deploy your latest dance moves to production? #AgileDancer"
  }
]

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto max-w-2xl px-4">
        <PostForm user={{
          name: "Samuel Alfonso",
          avatar: ""
        }} />
        
        <div className="space-y-4">
          {SAMPLE_POSTS.map((post, index) => (
            <WallPost key={index} {...post} />
          ))}
        </div>
      </div>
    </main>
  )
}
