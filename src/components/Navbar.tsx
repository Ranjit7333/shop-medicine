import { SHOP_CONFIG } from '../config'

export type ActivePage = 'shop' | 'doctors'

interface NavbarProps {
  activePage: ActivePage
  selectedCategory: string
  searchText: string
  onSearchChange: (value: string) => void
  onNavigatePage: (page: ActivePage) => void
  onSelectCategoryFromNav: (categoryId: string) => void
  cartCount: number
  cartTotal: number
  onOpenCart: () => void
}

const NAV_CATEGORY_LINKS = [
  { id: 'fever-pain', label: 'Fever & Pain' },
  { id: 'cold-cough', label: 'Cold & Cough' },
  { id: 'vitamins', label: 'Vitamins & Nutrition' },
  { id: 'diabetes', label: 'Diabetes Care' },
  { id: 'heart-bp', label: 'Heart & BP' },
  { id: 'skin-care', label: 'Skin & First Aid' },
  { id: 'devices', label: 'Healthcare Devices' },
  { id: 'baby-care', label: 'Baby & Mother' },
]

export function Navbar({
  activePage,
  selectedCategory,
  searchText,
  onSearchChange,
  onNavigatePage,
  onSelectCategoryFromNav,
  cartCount,
  cartTotal,
  onOpenCart,
}: NavbarProps) {
  return (
    <header className="navbar">
      <div className="navbar-top-strip">
        <span>📍 {SHOP_CONFIG.shopAddress}</span>
        <span>🕒 {SHOP_CONFIG.openHours}</span>
        <span>📞 Salesperson: {SHOP_CONFIG.salespersonPhoneDisplay}</span>
      </div>

      <div className="container navbar-main">
        <button
          type="button"
          className="brand brand-btn"
          onClick={() => onNavigatePage('shop')}
        >
          <div className="brand-logo-3d" aria-hidden="true">
            <span className="cross-plus">+</span>
          </div>
          <div className="brand-text-wrap">
            <div className="brand-name">{SHOP_CONFIG.shopName}</div>
            <div className="brand-tagline">{SHOP_CONFIG.tagline}</div>
          </div>
        </button>

        <div className="search-box">
          <span className="search-icon" aria-hidden="true">
            🔍
          </span>
          <input
            type="text"
            value={searchText}
            onChange={(e) => {
              onSearchChange(e.target.value)
              if (activePage !== 'shop') {
                onNavigatePage('shop')
              }
            }}
            placeholder="Search medicines, health products, or salts (e.g. Dolo 650, Digene)..."
            aria-label="Search medicines"
          />
          {searchText && (
            <button
              type="button"
              className="clear-search-btn"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>

        <button type="button" className="cart-btn" onClick={onOpenCart}>
          <span className="cart-btn-icon" aria-hidden="true">
            🛒
          </span>
          <div className="cart-btn-text">
            <span className="cart-btn-label">Cart ({cartCount})</span>
            <span className="cart-btn-price">₹{cartTotal}</span>
          </div>
        </button>
      </div>

      {/* Tata 1mg style category & Consult Doctors navigation strip */}
      <nav className="sub-navbar" aria-label="Main navigation">
        <div className="container sub-navbar-inner">
          <button
            type="button"
            className={`nav-link-item ${
              activePage === 'shop' && selectedCategory === 'all' ? 'active' : ''
            }`}
            onClick={() => onSelectCategoryFromNav('all')}
          >
            💊 All Medicines
          </button>

          <button
            type="button"
            className={`nav-link-item consult-nav-btn ${
              activePage === 'doctors' ? 'active' : ''
            }`}
            onClick={() => onNavigatePage('doctors')}
          >
            🩺 Consult Doctors <span className="nav-new-tag">LIVE</span>
          </button>

          {NAV_CATEGORY_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-link-item ${
                activePage === 'shop' && selectedCategory === item.id
                  ? 'active'
                  : ''
              }`}
              onClick={() => onSelectCategoryFromNav(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>
    </header>
  )
}
