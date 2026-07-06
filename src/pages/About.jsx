// Purpose: Presents the story, mission, and editorial perspective of the blog.
// Props: None.
// Logic: Uses static content to frame the brand vision and author story.
function About() {
  return (
    <main className="container page-shell">
      <section className="about-hero">
        <div>
          <p className="eyebrow">About Foodie&apos;s Journal</p>
          <h1>We celebrate food that feels personal, memorable, and beautifully shared.</h1>
          <p className="page-intro">
            Foodie&apos;s Journal is a place where recipes, memories, and everyday inspiration meet. We believe every meal can tell a story and every kitchen can become a creative studio.
          </p>
        </div>
        <div className="about-image-card">
          <img src="https://images.unsplash.com/photo-1493770348161-369560ae357d?auto=format&fit=crop&w=900&q=80" alt="A food editor arranging ingredients on a kitchen table" />
        </div>
      </section>

      <section className="about-grid">
        <article className="info-card">
          <h2>Our Mission</h2>
          <p>To inspire cooks of every level to create meals that feel fearless, warm, and worth savoring.</p>
        </article>
        <article className="info-card">
          <h2>Our Vision</h2>
          <p>To build a vibrant food community where stories, flavors, and creativity come together beautifully.</p>
        </article>
        <article className="info-card">
          <h2>Our Food Journey</h2>
          <p>From weekend brunches to candlelit suppers, we share recipes that connect comfort, culture, and curiosity.</p>
        </article>
      </section>
    </main>
  )
}

export default About
