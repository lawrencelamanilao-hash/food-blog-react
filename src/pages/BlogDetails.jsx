import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import posts from '../data/posts'

// Purpose: Displays a single blog entry and a few related posts.
// Props: None.
// Logic: Finds the current post from the route parameter and surfaces related items.
function BlogDetails() {
  const { id } = useParams()
  const currentPost = useMemo(() => posts.find((post) => post.id === Number(id)), [id])

  if (!currentPost) {
    return (
      <main className="container page-shell">
        <h1>Post not found</h1>
        <p>We could not find the article you are looking for.</p>
        <Link to="/blog" className="btn btn-primary">Back to blog</Link>
      </main>
    )
  }

  const relatedPosts = posts.filter((post) => post.id !== currentPost.id).slice(0, 3)

  return (
    <main className="container page-shell">
      <article className="detail-card">
        <img src={currentPost.image} alt={currentPost.title} className="detail-image" />
        <div className="detail-body">
          <div className="blog-meta">
            <span className="pill">{currentPost.category}</span>
            <span>{currentPost.date}</span>
          </div>
          <h1>{currentPost.title}</h1>
          <p className="detail-meta">By {currentPost.author}</p>
          <p className="detail-copy">{currentPost.content}</p>
          <p className="detail-copy">Every recipe has a story, and this one is about balance, ease, and making food feel generous. The textures and flavors are designed to delight without overcomplicating the process.</p>
        </div>
      </article>

      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">Related reads</p>
          <h2>You may also enjoy</h2>
        </div>
        <div className="card-grid">
          {relatedPosts.map((post) => (
            <article key={post.id} className="blog-card">
              <img src={post.image} alt={post.title} />
              <div className="blog-card-content">
                <h3>{post.title}</h3>
                <p>{post.description}</p>
                <Link to={`/blog/${post.id}`} className="text-link">Read More →</Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default BlogDetails
