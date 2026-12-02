import { SHOP_CONFIG } from '../config'
import type { Category } from '../data/medicines'

interface FooterProps {
  categories: Category[]
  onSelectCategory: (categoryId: string) => void
  onOpenCart: () => void
}

export function Footer({
  categories,
  onSelectCategory,
  onOpenCart,
}: FooterProps) {
  const quickCategories = categories.filter((c) => c.id !== 'all').slice(0, 6)

  return (
    <footer className="shop-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <div className="footer-brand-row">
              <div className="brand-logo-3d footer-logo" aria-hidden="true">
                +
              </div>
              <div>
                <h3>{SHOP_CONFIG.shopName}</h3>
                <p className="footer-tagline">{SHOP_CONFIG.tagline}</p>
              </div>
            </div>
            <p className="footer-about">
              Your neighborhood pharmacy for genuine medicines, wellness
              products, and health devices—delivered quickly with direct
              salesperson support.
            </p>
            <div className="footer-badges">
              <span>✅ 100% Genuine</span>
              <span>⚡ Quick Dispatch</span>
              <span>💊 Licensed Store</span>
            </div>
          </div>

          <div className="footer-links-col">
            <h4>Popular Categories</h4>
            <div className="footer-category-links">
              {quickCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                >
                  {cat.icon} {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div className="footer-contact-col">
            <h4>Order &amp; Store Support</h4>
            <p>📍 {SHOP_CONFIG.shopAddress}</p>
            <p>📞 Salesperson: {SHOP_CONFIG.salespersonPhoneDisplay}</p>
            <p>🕒 {SHOP_CONFIG.openHours}</p>
            <p>
              🚚 Free delivery on orders ₹{SHOP_CONFIG.freeDeliveryAbove}+
            </p>
            <button
              type="button"
              className="footer-cart-cta"
              onClick={onOpenCart}
            >
              🛒 Open Cart &amp; Order
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {SHOP_CONFIG.shopName}. All rights
            reserved.
          </span>
          <span className="developer-credit">
            💻 Developed by <strong>Rk Technology</strong>
          </span>
        </div>
      </div>
    </footer>
  )
}
