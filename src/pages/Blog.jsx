import BlogCard from '../components/BlogCard'
import posts from '../data/posts'

// Purpose: Lists all published blog posts in a responsive grid.
// Props: None.
// Logic: Maps through the shared posts array and renders a card for each entry.
function Blog() {
  return (
    <main className="container page-shell">
      <div className="section-heading">
        <p className="eyebrow">The latest stories</p>
        <h1>Browse all posts</h1>
      </div>
      <div className="card-grid">
        {posts.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>
    </main>
  )
}

export default Blog
