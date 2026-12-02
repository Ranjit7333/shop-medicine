import type { Medicine } from '../data/medicines'

interface MedicineCardProps {
  medicine: Medicine
  quantityInCart: number
  onAdd: (medicine: Medicine) => void
  onIncrease: (medicineId: string) => void
  onDecrease: (medicineId: string) => void
}

export function MedicineCard({
  medicine,
  quantityInCart,
  onAdd,
  onIncrease,
  onDecrease,
}: MedicineCardProps) {
  const discountPercent =
    medicine.mrp > medicine.price
      ? Math.round(((medicine.mrp - medicine.price) / medicine.mrp) * 100)
      : 0

  const isOutOfStock = medicine.stockQty <= 0
  const isLowStock = medicine.stockQty > 0 && medicine.stockQty <= 5
  const reachedMaxStock = quantityInCart >= medicine.stockQty

  return (
    <article className="medicine-card">
      <div className="medicine-card-top">
        {medicine.badge && (
          <span className="med-badge">{medicine.badge}</span>
        )}
        <span
          className={`rx-tag ${medicine.prescriptionRequired ? 'rx' : 'otc'}`}
          title={
            medicine.prescriptionRequired
              ? 'Prescription may be checked by pharmacist'
              : 'Available without prescription'
          }
        >
          {medicine.prescriptionRequired ? 'Rx' : 'OTC'}
        </span>
      </div>

      {/* Medicine product image from API/data */}
      <div className="medicine-visual">
        <img
          src={medicine.image}
          alt={medicine.name}
          className="medicine-image"
          loading="lazy"
        />
        <span className="pack-type-pill">{medicine.type}</span>
      </div>

      <div className="medicine-info">
        <div className="med-brand">{medicine.brand}</div>
        <h3 className="med-name">{medicine.name}</h3>
        <div className="med-pack">{medicine.packSize}</div>
        <div className="med-salt">{medicine.salt}</div>
        <div
          className={`stock-info ${
            isOutOfStock
              ? 'out-of-stock'
              : isLowStock
                ? 'low-stock'
                : 'in-stock'
          }`}
        >
          {isOutOfStock
            ? 'Out of Stock'
            : isLowStock
              ? `Only ${medicine.stockQty} left`
              : `Available Qty: ${medicine.stockQty}`}
        </div>
      </div>

      <div className="medicine-footer">
        <div className="price-block">
          <div className="price-row">
            <span className="price-now">₹{medicine.price}</span>
            {medicine.mrp > medicine.price && (
              <span className="price-mrp">₹{medicine.mrp}</span>
            )}
          </div>
          {discountPercent > 0 && (
            <span className="price-off">{discountPercent}% OFF</span>
          )}
        </div>

        {isOutOfStock ? (
          <button type="button" className="add-btn disabled" disabled>
            Out of Stock
          </button>
        ) : quantityInCart === 0 ? (
          <button
            type="button"
            className="add-btn"
            onClick={() => onAdd(medicine)}
          >
            ADD +
          </button>
        ) : (
          <div className="qty-stepper" aria-label={`Quantity for ${medicine.name}`}>
            <button
              type="button"
              onClick={() => onDecrease(medicine.id)}
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span>{quantityInCart}</span>
            <button
              type="button"
              onClick={() => onIncrease(medicine.id)}
              disabled={reachedMaxStock}
              title={reachedMaxStock ? 'Max available stock reached' : 'Increase'}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
        )}
      </div>
    </article>
  )
}
