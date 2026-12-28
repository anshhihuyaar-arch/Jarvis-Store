import './App.css'

const products = [
  {
    name: 'Jarvis Music',
    price: '₹1,999',
    icon: '♫',
    description: 'Experience your music in a smarter way.',
    features: ['Premium music experience', 'Modern interface', 'Lifetime purchase']
  },
  {
    name: 'Jarvis Assistant',
    price: '₹2,999',
    icon: '◈',
    description: 'Your intelligent personal AI assistant.',
    features: ['AI-powered assistance', 'Smart interactions', 'Lifetime purchase']
  },
  {
    name: 'DarkHack V9',
    price: '₹99',
    icon: '⚡',
    description: 'DarkHack V9 Android Application.',
    features: ['Android application', 'Digital product', 'APK download']
  }
]

function App() {
  return (
    <div className="app">
      <nav>
        <h2>JARVIS<span> STORE</span></h2>
        <a href="https://t.me/Its_jarvisstore">Support ↗</a>
      </nav>

      <main>
        <div className="tag">✦ PREMIUM DIGITAL PRODUCTS</div>
        <h1>THE FUTURE<br/><span>IS YOURS.</span></h1>
        <p>Discover powerful digital experiences with Jarvis technology.</p>

        <section className="products">
          {products.map(product => (
            <article key={product.name}>
              <div className="emoji">{product.icon}</div>
              <h2>{product.name}</h2>
              <p>{product.description}</p>
              <h2>{product.price}</h2>
              <ul>
                {product.features.map(feature => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <a href={product.name === 'DarkHack V9'
                ? 'upi://pay?pa=anshmauryaak204@okhdfcbank&pn=Ansh%20Maurya&am=99&cu=INR&tn=DarkHack%20V9'
                : 'https://t.me/Its_jarvisstore'}>
                {product.name === 'DarkHack V9' ? 'Pay ₹99 & Buy ↗' : 'Buy Now ↗'}
              </a>
            </article>
          ))}
        </section>

        <h2>Subscription Plans</h2>
        <section className="products">
          <article>
            <h2>Monthly</h2>
            <h1>₹99</h1>
            <p>Monthly subscription</p>
            <a href="upi://pay?pa=anshmauryaak204@okhdfcbank&pn=Ansh%20Maurya&am=99&cu=INR&tn=Monthly%20Subscription">Pay ₹99 ↗</a>
          </article>
          <article>
            <h2>Yearly</h2>
            <h1>₹799</h1>
            <p>Yearly subscription</p>
            <a href="upi://pay?pa=anshmauryaak204@okhdfcbank&pn=Ansh%20Maurya&am=799&cu=INR&tn=Yearly%20Subscription">Pay ₹799 ↗</a>
          </article>
        </section>

        <a className="support" href="https://t.me/Its_jarvisstore">
          Telegram Customer Support ↗
        </a>
      </main>

      <footer>© 2026 JARVIS STORE · ALL RIGHTS RESERVED</footer>
    </div>
  )
}

export default App
