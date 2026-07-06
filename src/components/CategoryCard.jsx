import { Link } from 'react-router-dom'

// Purpose: Renders a category tile that links to the category listing.
// Props: category object.
// Logic: Provides quick navigation to filtered content.
function CategoryCard({ category }) {
  return (
    <Link to="/categories" className="category-card">
      <h3>{category.name}</h3>
      <p>{category.description}</p>
    </Link>
  )
}

export default CategoryCard
