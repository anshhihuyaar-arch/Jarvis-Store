
import './App.css'

const BOT = 'https://t.me/JarvisStore_OfficialBot'

const products = [
  {
    name: 'Jarvis Assistant',
    icon: '◈',
    tag: 'AI INTELLIGENCE',
    description: 'Discover Jarvis Assistant, an AI-powered digital companion designed to help with intelligent conversations, everyday assistance and smart interactions. Explore its available AI capabilities through a modern assistant experience.',
    featured: true,
    features: ['AI-powered assistance', 'Smart conversations', 'Intelligent interactions', 'Modern assistant experience', 'Premium access'],
    details: ['AI assistance: interact with the assistant and explore its supported AI capabilities.', 'Smart interactions: use the available assistant interface for everyday queries.', 'Getting started: purchase an available plan through the official Telegram bot and follow the access instructions.', 'Availability: exact AI models and integrations depend on the current app version.'],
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
    description: 'Jarvis Music brings your music experience into a modern application. Explore the music interface, discover available playback features and enjoy a dedicated music experience.',
    features: ['Dedicated music application', 'Modern user interface', 'Music experience', 'Available subscription plans'],
    details: ['Music experience: explore the music features provided by the application.', 'Interface: access music-related options through its dedicated interface.', 'Getting started: purchase a plan and follow the official access instructions.', 'Availability: supported formats and playback features depend on the current version.'],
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
    description: 'DarkHack V9 is an Android digital application. Explore its application information, supported functionality and available access details before purchasing.',
    features: ['Android application', 'Digital access', 'Dedicated app experience'],
    details: ['Application information: explore the DarkHack V9 Android app.', 'Compatibility: check Android requirements before installation.', 'Access: purchase through the official Telegram bot.', 'Safety: review permissions and only use features you understand and are authorized to access.'],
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

                <details className="product-details" open>
                  <summary>FULL PRODUCT DETAILS <span>＋</span></summary>
                  <div className="details-content">
                    <h4>About this application</h4>
                    <p>{product.description}</p>
                    <h4>Features & capabilities</h4>
                    {product.details?.map((detail, i) => (
                      <p className="detail-item" key={i}>
                        <span>✦</span> {detail}
                      </p>
                    ))}
                    <h4>Available features</h4>
                    {product.features.map(feature => (
                      <p className="detail-item" key={feature}>
                        <span>✓</span> {feature}
                      </p>
                    ))}
                    <p className="detail-note">
                      For current compatibility, access instructions and support,
                      contact our official Telegram support team.
                    </p>
                  </div>
                </details>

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

