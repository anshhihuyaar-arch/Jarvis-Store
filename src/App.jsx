
import './App.css'

const BOT = 'https://t.me/JarvisStore_OfficialBot'

const products = [
  {
    name: 'Jarvis Assistant',
    icon: '◈',
    tag: 'AI INTELLIGENCE',
    description: 'Your intelligent personal AI companion.',
    featured: true,
    features: ['AI-powered assistance', 'Smart interactions', 'Premium experience'],
    plans: [
      { name: 'Monthly', price: '₹349', payload: 'jarvis_assistant_monthly' },
      { name: 'Yearly', price: '₹999', payload: 'jarvis_assistant_yearly' },
      { name: 'Lifetime', price: '₹2,999', payload: 'jarvis_assistant_lifetime' }
    ]
  },
  {
    name: 'Jarvis Music',
    icon: '♫',
    tag: 'MUSIC EXPERIENCE',
    description: 'Experience your music in a smarter way.',
    features: ['Premium music experience', 'Modern interface', 'Lifetime access'],
    plans: [
      { name: 'Monthly', price: '₹99', payload: 'jarvis_music_monthly' },
      { name: 'Yearly', price: '₹299', payload: 'jarvis_music_yearly' },
      { name: 'Lifetime', price: '₹1,999', payload: 'jarvis_music_lifetime' }
    ]
  },
  {
    name: 'DarkHack V9',
    icon: 'ϟ',
    tag: 'DIGITAL ACCESS',
    description: 'DarkHack V9 Android application.',
    features: ['Android application', 'Digital product', 'Lifetime access'],
    plans: [
      { name: 'Lifetime', price: '₹99', payload: 'darkhack_lifetime' }
    ]
  }
]

function App() {
  return (
    <div className="app">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="grid-bg" />

      <nav className="navbar">
        <a className="brand" href="#">
          <span className="brand-icon">J</span>
          JARVIS<span className="brand-light">STORE</span>
        </a>

        <a className="nav-support" href="https://t.me/Its_jarvisstore">
          <span className="online-dot" /> Support ↗
        </a>
      </nav>

      <main>
        <section className="hero">
          <div className="hero-label">
            <span className="spark">✦</span> PREMIUM DIGITAL ECOSYSTEM
          </div>

          <h1>
            UPGRADE YOUR
            <span className="gradient-text"> DIGITAL LIFE.</span>
          </h1>

          <p className="hero-description">
            Discover next-generation apps and intelligent digital experiences.
            Built for people who want more.
          </p>

          <a href="#products" className="hero-button">
            EXPLORE PRODUCTS <span>↓</span>
          </a>

          <div className="hero-stats">
            <div><strong>03</strong><span>PRODUCTS</span></div>
            <i />
            <div><strong>07</strong><span>PLANS</span></div>
            <i />
            <div><strong>24/7</strong><span>SUPPORT</span></div>
          </div>
        </section>

        <section className="products-section" id="products">
          <div className="section-heading">
            <div>
              <span className="section-kicker">OUR COLLECTION</span>
              <h2>Explore <span>Products.</span></h2>
            </div>
            <span className="section-count">01 — 03</span>
          </div>

          <div className="products">
            {products.map((product, index) => (
              <article
                className={`product-card ${product.featured ? 'featured' : ''}`}
                key={product.name}
                style={{ '--delay': `${index * 140}ms` }}
              >
                <div className="card-top">
                  <div className="product-icon">{product.icon}</div>
                  <span className="product-tag">{product.tag}</span>
                </div>

                {product.featured && (
                  <div className="popular-label">✦ FEATURED PRODUCT</div>
                )}

                <h3>{product.name}</h3>
                <p className="product-description">{product.description}</p>

                <div className="feature-list">
                  {product.features.map(feature => (
                    <div key={feature}>
                      <span>✓</span> {feature}
                    </div>
                  ))}
                </div>

                <div className="plans">
                  {product.plans.map(plan => (
                    <div className="plan-row" key={plan.payload}>
                      <div className="plan-info">
                        <span>{plan.name}</span>
                        <strong>{plan.price}</strong>
                      </div>

                      <a
                        className="buy-button"
                        href={`${BOT}?start=${plan.payload}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        BUY NOW <span>↗</span>
                      </a>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="support-banner">
          <div>
            <span className="section-kicker">NEED ASSISTANCE?</span>
            <h2>We're here to help.</h2>
            <p>Connect with our Telegram support team.</p>
          </div>

          <a href="https://t.me/Its_jarvisstore">
            CONTACT SUPPORT ↗
          </a>
        </section>
      </main>

      <footer>
        <a className="footer-brand" href="#">JARVIS STORE</a>
        <span>© 2026 ALL RIGHTS RESERVED.</span>
        <span>
          DEVELOPED BY <strong className="developer-name">ANSH KUSHWAHA ✦</strong>
        </span>
      </footer>
    </div>
  )
}

export default App

