import { prisma } from "../lib/prisma"

export default async function Home() {
  const users = await prisma.user.findMany()
  const posts = await prisma.post.findMany()
  return (
    <div className="text-2xl font-bold">
      <h1 className="text-4xl font-bold">Hello World</h1>
      <p>This is a paragraph</p>
      {users.map((user) => (
        <div key={user.id}>
          <h2>{user.name}</h2>
          <p>{user.email}</p>
        </div>
      ))}
      {posts.map((post) => (
        <div key={post.id}>
          <h2>{post.title}</h2>
          <p>{post.content}</p>
        </div>
      ))}
    </div>
  )
}
