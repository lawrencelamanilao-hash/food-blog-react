import { Link } from 'react-router-dom'

// Purpose: Displays a single blog preview card.
// Props: post object.
// Logic: Shows the image, category, title, summary, and a linked read-more action.
function BlogCard({ post }) {
  return (
    <article className="blog-card">
      <img src={post.image} alt={post.title} />
      <div className="blog-card-content">
        <div className="blog-meta">
          <span className="pill">{post.category}</span>
          <span>{post.date}</span>
        </div>
        <h3>{post.title}</h3>
        <p>{post.description}</p>
        <div className="blog-card-footer">
          <span>By {post.author}</span>
          <Link to={`/blog/${post.id}`} className="text-link">Read More →</Link>
        </div>
      </div>
    </article>
  )
}

export default BlogCard
