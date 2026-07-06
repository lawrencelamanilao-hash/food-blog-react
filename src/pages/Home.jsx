import Hero from '../components/Hero'
import BlogCard from '../components/BlogCard'
import CategoryCard from '../components/CategoryCard'
import posts from '../data/posts'

// Purpose: Renders the landing page for the food blog.
// Props: None.
// Logic: Pulls featured posts and categories to compose the home experience.
function Home() {
  const featuredPosts = posts.slice(0, 3)
  const categories = [
    { name: 'Breakfast', description: 'Bright mornings and cozy recipes.' },
    { name: 'Lunch', description: 'Easy midday staples and picnic favorites.' },
    { name: 'Dinner', description: 'Comforting plates for every night of the week.' },
    { name: 'Desserts', description: 'Sweet finishes and special treats.' },
    { name: 'Snacks', description: 'Crisp, flavorful bites to share.' },
    { name: 'Drinks', description: 'Fresh, sparkling, and aromatic sips.' },
  ]

  return (
    <main>
      <Hero />
      <section className="container section-block">
        <div className="section-heading">
          <p className="eyebrow">Featured recipes</p>
          <h2>Freshly curated for your next bite</h2>
        </div>
        <div className="card-grid">
          {featuredPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      <section className="container section-block">
        <div className="section-heading">
          <p className="eyebrow">Explore by mood</p>
          <h2>Popular categories</h2>
        </div>
        <div className="category-grid">
          {categories.map((category) => (
            <CategoryCard key={category.name} category={category} />
          ))}
        </div>
      </section>

      <section className="container section-block">
        <div className="section-heading">
          <p className="eyebrow">Stay inspired</p>
          <h2>Join the newsletter</h2>
        </div>
        <div className="newsletter-card">
          <p>Receive weekly recipe inspiration, seasonal stories, and kitchen tips.</p>
          <form className="newsletter-form">
            <input type="email" placeholder="Email address" aria-label="Email address" />
            <button type="submit" className="btn btn-primary">Subscribe</button>
          </form>
        </div>
      </section>
    </main>
  )
}

export default Home
