import { useEffect, useRef, useState } from 'react'
import { getCategories, getDoctors, getMedicines } from './api/medicineApi'
import './App.css'
import { CartDrawer } from './components/CartDrawer'
import { CategoryBar } from './components/CategoryBar'
import { DoctorsSection } from './components/DoctorsSection'
import { Footer } from './components/Footer'
import { HeroBanner } from './components/HeroBanner'
import { MedicineCard } from './components/MedicineCard'
import { Navbar, type ActivePage } from './components/Navbar'
import { PromoBanners } from './components/PromoBanners'
import type { Doctor } from './data/doctors'
import type { CartItem, Category, Medicine } from './data/medicines'

function App() {
  const [activePage, setActivePage] = useState<ActivePage>('shop')
  const [categories, setCategories] = useState<Category[]>([])
  const [medicines, setMedicines] = useState<Medicine[]>([])
  const [doctors, setDoctors] = useState<Doctor[]>([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')

  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchText, setSearchText] = useState('')
  const [cart, setCart] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)

  const productsSectionRef = useRef<HTMLElement | null>(null)

  // Load categories, medicines, and doctors from our API helper
  useEffect(() => {
    async function loadStoreData() {
      try {
        setLoading(true)
        setLoadError('')
        const [categoryList, medicineList, doctorList] = await Promise.all([
          getCategories(),
          getMedicines(),
          getDoctors(),
        ])
        setCategories(categoryList)
        setMedicines(medicineList)
        setDoctors(doctorList)
      } catch (error) {
        const message =
          error instanceof Error
            ? error.message
            : 'Unable to load store data right now.'
        setLoadError(message)
      } finally {
        setLoading(false)
      }
    }

    loadStoreData()
  }, [])

  // Filter medicines by chosen category and search text
  const filteredMedicines = medicines.filter((medicine) => {
    const matchesCategory =
      selectedCategory === 'all' || medicine.categoryId === selectedCategory

    const query = searchText.trim().toLowerCase()
    const matchesSearch =
      query === '' ||
      medicine.name.toLowerCase().includes(query) ||
      medicine.brand.toLowerCase().includes(query) ||
      medicine.salt.toLowerCase().includes(query)

    return matchesCategory && matchesSearch
  })

  const activeCategoryName =
    categories.find((c) => c.id === selectedCategory)?.name ?? 'All Medicines'

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const cartTotal = cart.reduce(
    (sum, item) => sum + item.medicine.price * item.quantity,
    0
  )

  function addToCart(medicine: Medicine) {
    if (medicine.stockQty <= 0) return

    setCart((prev) => {
      const existing = prev.find((item) => item.medicine.id === medicine.id)
      if (existing) {
        if (existing.quantity >= medicine.stockQty) return prev
        return prev.map((item) =>
          item.medicine.id === medicine.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prev, { medicine, quantity: 1 }]
    })
  }

  function increaseQuantity(medicineId: string) {
    setCart((prev) =>
      prev.map((item) => {
        if (item.medicine.id !== medicineId) return item
        if (item.quantity >= item.medicine.stockQty) return item
        return { ...item, quantity: item.quantity + 1 }
      })
    )
  }

  function decreaseQuantity(medicineId: string) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.medicine.id === medicineId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  function removeFromCart(medicineId: string) {
    setCart((prev) => prev.filter((item) => item.medicine.id !== medicineId))
  }

  function clearCart() {
    setCart([])
  }

  function scrollToMedicines() {
    setTimeout(() => {
      productsSectionRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, 50)
  }

  function handleSelectCategoryAndShow(categoryId: string) {
    setActivePage('shop')
    setSelectedCategory(categoryId)
    scrollToMedicines()
  }

  function handleOpenDoctors() {
    setActivePage('doctors')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="app-wrapper">
      <div className="bg-watermark" aria-hidden="true" />

      <Navbar
        activePage={activePage}
        selectedCategory={selectedCategory}
        searchText={searchText}
        onSearchChange={setSearchText}
        onNavigatePage={(page) => {
          setActivePage(page)
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }}
        onSelectCategoryFromNav={handleSelectCategoryAndShow}
        cartCount={cartCount}
        cartTotal={cartTotal}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main>
        {activePage === 'doctors' ? (
          <DoctorsSection
            doctors={doctors}
            loading={loading}
            onBackToShop={() => {
              setActivePage('shop')
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          />
        ) : (
          <>
            <PromoBanners
              onSelectCategory={handleSelectCategoryAndShow}
              onOpenDoctors={handleOpenDoctors}
              onOrderNowClick={scrollToMedicines}
            />

            <HeroBanner
              onExploreClick={scrollToMedicines}
              onSelectCategory={setSelectedCategory}
            />

            <CategoryBar
              categories={categories}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />

            <section className="products-section" ref={productsSectionRef}>
              <div className="container">
                <div className="section-header">
                  <div>
                    <h2>{activeCategoryName}</h2>
                    <p>
                      Showing {filteredMedicines.length}{' '}
                      {filteredMedicines.length === 1
                        ? 'medicine'
                        : 'medicines'}
                      {searchText ? ` for "${searchText}"` : ''}
                    </p>
                  </div>

                  {(selectedCategory !== 'all' || searchText !== '') && (
                    <button
                      type="button"
                      className="reset-filter-btn"
                      onClick={() => {
                        setSelectedCategory('all')
                        setSearchText('')
                      }}
                    >
                      Show All Medicines
                    </button>
                  )}
                </div>

                {loading ? (
                  <div className="empty-products">
                    <p>Loading medicines...</p>
                  </div>
                ) : loadError ? (
                  <div className="empty-products">
                    <p>{loadError}</p>
                  </div>
                ) : filteredMedicines.length === 0 ? (
                  <div className="empty-products">
                    <p>
                      No medicines matched your search. Try another name or
                      category.
                    </p>
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={() => {
                        setSelectedCategory('all')
                        setSearchText('')
                      }}
                    >
                      Reset Search
                    </button>
                  </div>
                ) : (
                  <div className="medicine-grid">
                    {filteredMedicines.map((medicine) => {
                      const cartItem = cart.find(
                        (item) => item.medicine.id === medicine.id
                      )
                      return (
                        <MedicineCard
                          key={medicine.id}
                          medicine={medicine}
                          quantityInCart={cartItem ? cartItem.quantity : 0}
                          onAdd={addToCart}
                          onIncrease={increaseQuantity}
                          onDecrease={decreaseQuantity}
                        />
                      )
                    })}
                  </div>
                )}
              </div>
            </section>
          </>
        )}
      </main>

      {/* Floating mobile cart bar when items are added */}
      {cartCount > 0 && !isCartOpen && (
        <div className="floating-cart-bar">
          <div>
            <strong>{cartCount} items</strong> • ₹{cartTotal}
          </div>
          <button type="button" onClick={() => setIsCartOpen(true)}>
            View Cart &amp; Order →
          </button>
        </div>
      )}

      <Footer
        categories={categories}
        onSelectCategory={handleSelectCategoryAndShow}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onIncrease={increaseQuantity}
        onDecrease={decreaseQuantity}
        onRemove={removeFromCart}
        onClearCart={clearCart}
      />
    </div>
  )
}

export default App
