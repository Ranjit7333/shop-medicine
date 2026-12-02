import { useEffect, useState } from 'react'
import { SHOP_CONFIG } from '../config'

interface PromoBannersProps {
  onSelectCategory: (categoryId: string) => void
  onOpenDoctors: () => void
  onOrderNowClick: () => void
}

interface PromoSlide {
  id: string
  tag: string
  title: string
  subtitle: string
  caption: string
  ctaLabel: string
  bgStyle: string
  icon: string
  actionType: 'category' | 'doctors'
  categoryId?: string
}

const PROMO_SLIDES: PromoSlide[] = [
  {
    id: 'slide-1',
    tag: 'Air of Care',
    title: 'Everyday essentials for cough, allergy & breathing care',
    subtitle: 'Trusted syrups, nasal sprays, and immunity boosters in stock.',
    caption: 'Cold, Cough & Immunity Care',
    ctaLabel: 'Explore now',
    bgStyle: 'linear-gradient(120deg, #0d5c75 0%, #14919b 58%, #38bdf8 100%)',
    icon: '🌬️',
    actionType: 'category',
    categoryId: 'cold-cough',
  },
  {
    id: 'slide-2',
    tag: 'Diabetes & Heart Care',
    title: 'Monthly regular medicines with up to 18% instant savings',
    subtitle: 'Genuine strips, glucometers, and BP monitors ready for dispatch.',
    caption: 'Monthly Diabetes & BP Essentials',
    ctaLabel: 'Shop Diabetes Care',
    bgStyle: 'linear-gradient(120deg, #4c1d95 0%, #7c3aed 55%, #ec4899 100%)',
    icon: '🩸',
    actionType: 'category',
    categoryId: 'diabetes',
  },
  {
    id: 'slide-3',
    tag: 'Doctor Desk',
    title: 'Consult experienced doctors near you in minutes',
    subtitle: 'General Physicians, Child Specialists, Skin & Heart Doctors.',
    caption: 'Book Specialist Doctor Consultation',
    ctaLabel: 'Consult Doctors',
    bgStyle: 'linear-gradient(120deg, #065f46 0%, #0f766e 55%, #14b8a6 100%)',
    icon: '🩺',
    actionType: 'doctors',
  },
  {
    id: 'slide-4',
    tag: 'Vitamins & Wellness',
    title: 'Daily multivitamins, calcium & energy support for all ages',
    subtitle: 'Boost immunity with Shelcal, Zincovit, Becosules & Revital H.',
    caption: 'Vitamins & Daily Family Nutrition',
    ctaLabel: 'View Vitamins',
    bgStyle: 'linear-gradient(120deg, #b45309 0%, #ea580c 55%, #fb7185 100%)',
    icon: '💊',
    actionType: 'category',
    categoryId: 'vitamins',
  },
]

export function PromoBanners({
  onSelectCategory,
  onOpenDoctors,
  onOrderNowClick,
}: PromoBannersProps) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    if (isHovered) return

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % PROMO_SLIDES.length)
    }, 4000)

    return () => clearInterval(timer)
  }, [isHovered])

  function handlePrevSlide() {
    setCurrentSlide(
      (prev) => (prev - 1 + PROMO_SLIDES.length) % PROMO_SLIDES.length
    )
  }

  function handleNextSlide() {
    setCurrentSlide((prev) => (prev + 1) % PROMO_SLIDES.length)
  }

  function handleSlideCta(slide: PromoSlide) {
    if (slide.actionType === 'doctors') {
      onOpenDoctors()
    } else if (slide.categoryId) {
      onSelectCategory(slide.categoryId)
    }
  }

  return (
    <section
      className="promo-section"
      aria-label="Special offers and announcements"
    >
      <div className="container">
        {/* Top split banner: Classic slideshow on left + Sale card on right */}
        <div className="promo-top-grid">
          <div
            className="slideshow-container"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* Top-left slide counter like 1 / 4 */}
            <div className="slide-number">
              {currentSlide + 1} / {PROMO_SLIDES.length}
            </div>

            {/* Smooth horizontal sliding track */}
            <div
              className="slides-track"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {PROMO_SLIDES.map((slide) => (
                <div
                  key={slide.id}
                  className="promo-slide-card"
                  style={{ background: slide.bgStyle }}
                >
                  <div className="promo-slide-left">
                    <div className="promo-slide-tag">{slide.tag}</div>
                    <h2>{slide.title}</h2>
                    <p>{slide.subtitle}</p>
                    <button
                      type="button"
                      className="promo-cta-btn"
                      onClick={() => handleSlideCta(slide)}
                    >
                      {slide.ctaLabel}
                    </button>
                  </div>
                  <div className="promo-slide-visual" aria-hidden="true">
                    <div className="promo-glow-circle">{slide.icon}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Left & Right edge arrows (< and >) */}
            <button
              type="button"
              className="slider-arrow prev"
              onClick={handlePrevSlide}
              aria-label="Previous slide"
            >
              &#10094;
            </button>
            <button
              type="button"
              className="slider-arrow next"
              onClick={handleNextSlide}
              aria-label="Next slide"
            >
              &#10095;
            </button>

            {/* Bottom caption & dots directly on the slider */}
            <div className="slider-bottom-overlay">
              <div className="slide-caption">
                {PROMO_SLIDES[currentSlide].caption}
              </div>
              <div className="carousel-dots">
                {PROMO_SLIDES.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`carousel-dot ${
                      index === currentSlide ? 'active' : ''
                    }`}
                    onClick={() => setCurrentSlide(index)}
                    aria-label={`Show slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Offer Ad Card */}
          <div className="promo-side-ad">
            <div className="sale-ribbon">MONTH END SALE</div>
            <h3>Up to 20% off on Medicines</h3>
            <p className="side-ad-sub">
              EXTRA savings &amp; Free Delivery above ₹
              {SHOP_CONFIG.freeDeliveryAbove}
            </p>
            <div className="side-ad-footer">
              <button
                type="button"
                className="side-ad-btn"
                onClick={onOrderNowClick}
              >
                Order now
              </button>
              <div className="side-ad-images" aria-hidden="true">
                <img src="/images/capsule.jpg" alt="" />
                <img src="/images/tablet.jpg" alt="" />
              </div>
            </div>
          </div>
        </div>

        {/* Centered tagline strip like Tata 1mg */}
        <div className="promo-headline-strip">
          <h2>
            {SHOP_CONFIG.shopName}: Your Trusted Online Pharmacy &amp; Healthcare
            Store
          </h2>
        </div>

        {/* Care Plan / Consultation Strip */}
        <div className="care-plan-strip">
          <div className="care-plan-left">
            <span className="care-plan-badge">Care Plan</span>
            <div>
              <strong>
                Free home delivery on orders ₹{SHOP_CONFIG.freeDeliveryAbove}+
              </strong>{' '}
              and instant doctor consultation booking from home.
            </div>
          </div>
          <button
            type="button"
            className="care-plan-btn"
            onClick={onOpenDoctors}
          >
            Consult Doctors
          </button>
        </div>
      </div>
    </section>
  )
}
