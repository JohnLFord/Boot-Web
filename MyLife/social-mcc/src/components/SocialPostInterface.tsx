import { useState } from 'react'

interface Post {
  id: number
  author: string
  content: string
  likes: number
  createdAt: string
}

export default function SocialPostInterface() {
  const [postText, setPostText] = useState<string>('')

  const [posts, setPosts] = useState<Post[]>([])

  const handlePost = (): void => {
    if (!postText.trim()) return

    const newPost: Post = {
      id: Date.now(),
      author: 'You',
      content: postText,
      likes: 0,
      createdAt: new Date().toLocaleString(),
    }

    setPosts((prev) => [newPost, ...prev])
    setPostText('')
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-white rounded-2xl shadow p-4">
        <h2 className="text-xl font-bold mb-4">
          Create Post
        </h2>

        <textarea
          value={postText}
          onChange={(e) => setPostText(e.target.value)}
          placeholder="What's on your mind?"
          className="w-full border rounded-xl p-3 min-h-[120px]"
        />

        <button
          onClick={handlePost}
          className="mt-3 bg-blue-500 text-white px-4 py-2 rounded-xl"
        >
          Post
        </button>
      </div>

      <div className="mt-6 space-y-4">
        {posts.map((post) => (
          <div
            key={post.id}
            className="bg-white shadow rounded-2xl p-4"
          >
            <h3 className="font-semibold">
              {post.author}
            </h3>

            <small className="text-gray-500">
              {post.createdAt}
            </small>

            <p className="mt-2">
              {post.content}
            </p>

            <div className="mt-3 flex gap-4">
              <button>
                👍 {post.likes}
              </button>

              <button>
                💬 Comment
              </button>

              <button>
                🔄 Share
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}