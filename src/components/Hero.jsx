import { Link } from 'react-router-dom'

// Purpose: Introduces the website with a polished hero section.
// Props: None.
// Logic: Presents the brand message and a primary call to action.
function Hero() {
  return (
    <section className="hero-section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Fresh stories, bold flavors</p>
          <h1>Discover Delicious Recipes and Food Adventures</h1>
          <p className="hero-text">
            From cozy brunch ideas to elegant dinner tables, Foodie&apos;s Journal brings you inspiring recipes, kitchen tips, and beautiful food stories.
          </p>
          <div className="hero-actions">
            <Link to="/blog" className="btn btn-primary">Explore Recipes</Link>
            <Link to="/about" className="btn btn-secondary">Meet the Creator</Link>
          </div>
        </div>

        <div className="hero-card">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80"
            alt="A vibrant plated meal served on a table"
          />
          <div className="hero-card-caption">
            <span>Featured this week</span>
            <strong>Golden Harvest Pasta</strong>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
