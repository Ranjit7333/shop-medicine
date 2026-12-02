import { SHOP_CONFIG } from '../config'

interface HeroBannerProps {
  onExploreClick: () => void
  onSelectCategory: (categoryId: string) => void
}

export function HeroBanner({ onExploreClick, onSelectCategory }: HeroBannerProps) {
  return (
    <section className="hero-section" id="top">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-pill">
            ✨ Up to 20% OFF on Everyday Medicines
          </div>
          <h1>
            Your Trusted Pharmacy,{' '}
            <span className="highlight-text">Delivered Fast</span>
          </h1>
          <p className="hero-description">
            Browse all medicine categories at{' '}
            <strong>{SHOP_CONFIG.shopName}</strong>. Add medicines to your cart
            and send your order directly to our shop salesperson in one click.
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn-primary"
              onClick={onExploreClick}
            >
              Browse Medicines ↓
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                onSelectCategory('vitamins')
                onExploreClick()
              }}
            >
              Vitamins &amp; Wellness
            </button>
          </div>

          <div className="hero-trust-row">
            <div className="trust-item">
              <span>✅</span> 100% Genuine Stock
            </div>
            <div className="trust-item">
              <span>⚡</span> Quick Shop Dispatch
            </div>
            <div className="trust-item">
              <span>💬</span> Direct Salesperson Order
            </div>
          </div>
        </div>

        {/* 3D floating medicine showcase */}
        <div className="hero-3d-stage" aria-hidden="true">
          <div className="hero-3d-card">
            <div className="card-3d-badge">24/7 Care</div>

            <div className="capsule-3d">
              <div className="capsule-half capsule-left"></div>
              <div className="capsule-half capsule-right"></div>
            </div>

            <div className="med-box-3d">
              <div className="med-box-front">
                <div className="med-box-cross">+</div>
                <div className="med-box-title">SAHOO CARE</div>
                <div className="med-box-sub">Genuine Pharmacy</div>
              </div>
              <div className="med-box-side"></div>
              <div className="med-box-top"></div>
            </div>

            <div className="floating-chip chip-top">
              <span>💊</span> 500+ Medicines
            </div>
            <div className="floating-chip chip-bottom">
              <span>🚚</span> Free Delivery ₹{SHOP_CONFIG.freeDeliveryAbove}+
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
