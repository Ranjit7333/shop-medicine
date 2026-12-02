import type { Category } from '../data/medicines'

interface CategoryBarProps {
  categories: Category[]
  selectedCategory: string
  onSelectCategory: (categoryId: string) => void
}

export function CategoryBar({
  categories,
  selectedCategory,
  onSelectCategory,
}: CategoryBarProps) {
  return (
    <section className="categories-section" id="categories">
      <div className="container">
        <div className="section-header">
          <div>
            <h2>Shop by Health Category</h2>
            <p>Select a category to view available medicines</p>
          </div>
        </div>

        <div className="category-grid">
          {categories.map((category) => {
            const isActive = selectedCategory === category.id
            return (
              <button
                key={category.id}
                type="button"
                className={`category-card ${isActive ? 'active' : ''}`}
                onClick={() => onSelectCategory(category.id)}
              >
                <span
                  className="category-icon-box"
                  style={{ backgroundColor: `${category.color}18` }}
                >
                  {category.icon}
                </span>
                <span className="category-name">{category.name}</span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
