import { useMemo, useState } from 'react'
import BlogCard from '../components/BlogCard'
import posts from '../data/posts'

// Purpose: Filters blog posts by category when a user selects a category.
// Props: None.
// Logic: Uses local state and the posts collection to show matching articles.
function Categories() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = useMemo(() => ['All', ...new Set(posts.map((post) => post.category))], [])
  const filteredPosts = useMemo(() => {
    if (selectedCategory === 'All') {
      return posts
    }
    return posts.filter((post) => post.category === selectedCategory)
  }, [selectedCategory])

  return (
    <main className="container page-shell">
      <div className="section-heading">
        <p className="eyebrow">Browse by flavor</p>
        <h1>Choose a category</h1>
      </div>

      <div className="category-filter">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={category === selectedCategory ? 'filter-chip active' : 'filter-chip'}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="card-grid">
        {filteredPosts.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>
    </main>
  )
}

export default Categories
