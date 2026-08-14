function Hero() {
  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="top">
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow">A state-management field guide</p>
          <h1 className="hero-title">
            State Management, <span className="hero-title-accent">Made Practical</span>
          </h1>
          <p className="hero-subtitle">
            StateHub Store is a working shop built to show two ways of sharing
            state across a React app side by side: the built-in{' '}
            <strong>Context API</strong> for lightweight UI state, and{' '}
            <strong>Redux Toolkit</strong> for a real product catalog and cart,
            fetched asynchronously and kept in sync everywhere it's needed.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={scrollToProducts}>
              Browse products
            </button>
            <div className="hero-legend">
              <span className="legend-dot legend-dot-context" /> Context: theme &amp; notifications
              <br />
              <span className="legend-dot legend-dot-redux" /> Redux: products &amp; cart
            </div>
          </div>
        </div>

        <div className="hero-diagram" aria-hidden="true">
          <div className="flow-card flow-card-context">
            <span className="flow-card-label">Context API</span>
            <span className="flow-card-row">theme</span>
            <span className="flow-card-row">notification</span>
          </div>
          <div className="flow-arrow">→</div>
          <div className="flow-card flow-card-app">
            <span className="flow-card-label">App UI</span>
            <span className="flow-card-row">Navbar</span>
            <span className="flow-card-row">Products</span>
            <span className="flow-card-row">Cart</span>
          </div>
          <div className="flow-arrow">←</div>
          <div className="flow-card flow-card-redux">
            <span className="flow-card-label">Redux Store</span>
            <span className="flow-card-row">productsSlice</span>
            <span className="flow-card-row">cartSlice</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
