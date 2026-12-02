import { useState } from 'react'
import { SHOP_CONFIG } from '../config'
import type { CartItem, CustomerDetails } from '../data/medicines'

interface CartDrawerProps {
  isOpen: boolean
  items: CartItem[]
  onClose: () => void
  onIncrease: (medicineId: string) => void
  onDecrease: (medicineId: string) => void
  onRemove: (medicineId: string) => void
  onClearCart: () => void
}

const INITIAL_CUSTOMER: CustomerDetails = {
  name: '',
  phone: '',
  address: '',
  paymentMethod: 'Cash on Delivery',
  notes: '',
}

function buildSalespersonMessage(
  orderId: string,
  items: CartItem[],
  customer: CustomerDetails,
  subtotal: number,
  deliveryFee: number,
  grandTotal: number
) {
  const itemLines = items
    .map(
      (item, index) =>
        `${index + 1}. ${item.medicine.name} (${item.medicine.packSize}) x ${item.quantity} = ₹${item.medicine.price * item.quantity}`
    )
    .join('\n')

  return [
    `*NEW ORDER - ${SHOP_CONFIG.shopName}*`,
    `Order ID: ${orderId}`,
    ``,
    `*Customer Details:*`,
    `Name: ${customer.name}`,
    `Phone: ${customer.phone}`,
    `Address: ${customer.address}`,
    `Payment: ${customer.paymentMethod}`,
    customer.notes ? `Notes: ${customer.notes}` : '',
    ``,
    `*Ordered Medicines:*`,
    itemLines,
    ``,
    `Items Subtotal: ₹${subtotal}`,
    `Delivery Charge: ${deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}`,
    `*Grand Total: ₹${grandTotal}*`,
  ]
    .filter(Boolean)
    .join('\n')
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onIncrease,
  onDecrease,
  onRemove,
  onClearCart,
}: CartDrawerProps) {
  const [customer, setCustomer] = useState<CustomerDetails>(INITIAL_CUSTOMER)
  const [errorMessage, setErrorMessage] = useState('')
  const [submittedOrder, setSubmittedOrder] = useState<{
    orderId: string
    messageText: string
  } | null>(null)
  const [copied, setCopied] = useState(false)

  if (!isOpen) return null

  const subtotal = items.reduce(
    (sum, item) => sum + item.medicine.price * item.quantity,
    0
  )
  const totalMrp = items.reduce(
    (sum, item) => sum + item.medicine.mrp * item.quantity,
    0
  )
  const totalSavings = totalMrp - subtotal
  const deliveryFee =
    subtotal === 0 || subtotal >= SHOP_CONFIG.freeDeliveryAbove
      ? 0
      : SHOP_CONFIG.deliveryFee
  const grandTotal = subtotal + deliveryFee

  function handleSubmitOrder(event: React.FormEvent) {
    event.preventDefault()

    if (items.length === 0) {
      setErrorMessage('Please add at least one medicine to your cart.')
      return
    }
    if (!customer.name.trim()) {
      setErrorMessage('Please enter your full name.')
      return
    }
    const cleanPhone = customer.phone.replace(/\D/g, '')
    if (cleanPhone.length < 10) {
      setErrorMessage('Please enter a valid 10-digit mobile number.')
      return
    }
    if (!customer.address.trim()) {
      setErrorMessage('Please enter your delivery address.')
      return
    }

    setErrorMessage('')

    const orderId = `SMS-${Math.floor(1000 + Math.random() * 9000)}`
    const messageText = buildSalespersonMessage(
      orderId,
      items,
      {
        ...customer,
        name: customer.name.trim(),
        phone: customer.phone.trim(),
        address: customer.address.trim(),
        notes: customer.notes.trim(),
      },
      subtotal,
      deliveryFee,
      grandTotal
    )

    setSubmittedOrder({ orderId, messageText })

    // Open WhatsApp with pre-filled message to the shop salesperson
    const whatsappUrl = `https://wa.me/${SHOP_CONFIG.salespersonWhatsapp}?text=${encodeURIComponent(
      messageText
    )}`
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  async function handleCopyMessage() {
    if (!submittedOrder) return
    try {
      await navigator.clipboard.writeText(submittedOrder.messageText)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  function handleStartNewOrder() {
    setSubmittedOrder(null)
    setCustomer(INITIAL_CUSTOMER)
    setErrorMessage('')
    setCopied(false)
    onClearCart()
    onClose()
  }

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside
        className="cart-drawer"
        onClick={(e) => e.stopPropagation()}
        aria-label="Shopping Cart and Order Checkout"
      >
        <div className="drawer-header">
          <div>
            <h2>{submittedOrder ? 'Order Sent!' : 'Your Medicine Cart'}</h2>
            <p>
              {submittedOrder
                ? `Order ${submittedOrder.orderId} ready for salesperson`
                : `${items.length} ${items.length === 1 ? 'item' : 'items'} selected`}
            </p>
          </div>
          <button
            type="button"
            className="drawer-close-btn"
            onClick={onClose}
            aria-label="Close cart"
          >
            ✕
          </button>
        </div>

        <div className="drawer-body">
          {submittedOrder ? (
            <div className="order-success-box">
              <div className="success-icon">✅</div>
              <h3>Thank you, {customer.name}!</h3>
              <p>
                Your order details have been prepared for{' '}
                <strong>{SHOP_CONFIG.shopName}</strong> salesperson (
                {SHOP_CONFIG.salespersonPhoneDisplay}).
              </p>

              <div className="message-preview-box">
                <div className="preview-label">Message for Salesperson:</div>
                <pre>{submittedOrder.messageText}</pre>
              </div>

              <div className="success-actions">
                <a
                  className="btn-whatsapp"
                  href={`https://wa.me/${SHOP_CONFIG.salespersonWhatsapp}?text=${encodeURIComponent(
                    submittedOrder.messageText
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  💬 Send on WhatsApp
                </a>

                <a
                  className="btn-sms"
                  href={`sms:+${SHOP_CONFIG.salespersonWhatsapp}?body=${encodeURIComponent(
                    submittedOrder.messageText
                  )}`}
                >
                  📱 Send via SMS
                </a>

                <button
                  type="button"
                  className="btn-copy"
                  onClick={handleCopyMessage}
                >
                  {copied ? '✓ Copied Message!' : '📋 Copy Order Message'}
                </button>

                <button
                  type="button"
                  className="btn-new-order"
                  onClick={handleStartNewOrder}
                >
                  Done &amp; Clear Cart
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-cart-icon">🛒</div>
              <h3>Your cart is empty</h3>
              <p>Add medicines from the categories to place an order.</p>
              <button type="button" className="btn-primary" onClick={onClose}>
                Browse Medicines
              </button>
            </div>
          ) : (
            <>
              <div className="cart-items-list">
                {items.map(({ medicine, quantity }) => (
                  <div key={medicine.id} className="cart-item-row">
                    <div className="cart-item-info">
                      <div className="cart-item-name">{medicine.name}</div>
                      <div className="cart-item-sub">
                        {medicine.packSize} • ₹{medicine.price} each (Max:{' '}
                        {medicine.stockQty})
                      </div>
                      <button
                        type="button"
                        className="remove-item-btn"
                        onClick={() => onRemove(medicine.id)}
                      >
                        Remove
                      </button>
                    </div>

                    <div className="cart-item-right">
                      <div className="qty-stepper small">
                        <button
                          type="button"
                          onClick={() => onDecrease(medicine.id)}
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span>{quantity}</span>
                        <button
                          type="button"
                          onClick={() => onIncrease(medicine.id)}
                          disabled={quantity >= medicine.stockQty}
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      <div className="cart-item-total">
                        ₹{medicine.price * quantity}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bill-summary">
                <div className="bill-row">
                  <span>Items Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                {totalSavings > 0 && (
                  <div className="bill-row savings">
                    <span>Your Total Savings</span>
                    <span>−₹{totalSavings}</span>
                  </div>
                )}
                <div className="bill-row">
                  <span>
                    Delivery Charge (Free above ₹{SHOP_CONFIG.freeDeliveryAbove})
                  </span>
                  <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
                </div>
                <div className="bill-row total">
                  <span>Grand Total</span>
                  <span>₹{grandTotal}</span>
                </div>
              </div>

              <form className="customer-form" onSubmit={handleSubmitOrder}>
                <h3>Customer Delivery Details</h3>

                {errorMessage && (
                  <div className="form-error">{errorMessage}</div>
                )}

                <label>
                  Full Name *
                  <input
                    type="text"
                    placeholder="e.g. Rahul Sahoo"
                    value={customer.name}
                    onChange={(e) =>
                      setCustomer({ ...customer, name: e.target.value })
                    }
                  />
                </label>

                <label>
                  Mobile Number *
                  <input
                    type="tel"
                    placeholder="e.g. 9876543210"
                    value={customer.phone}
                    onChange={(e) =>
                      setCustomer({ ...customer, phone: e.target.value })
                    }
                  />
                </label>

                <label>
                  Delivery Address &amp; Landmark *
                  <textarea
                    rows={2}
                    placeholder="House no, street, area, landmark..."
                    value={customer.address}
                    onChange={(e) =>
                      setCustomer({ ...customer, address: e.target.value })
                    }
                  />
                </label>

                <label>
                  Payment Option
                  <select
                    value={customer.paymentMethod}
                    onChange={(e) =>
                      setCustomer({
                        ...customer,
                        paymentMethod: e.target
                          .value as CustomerDetails['paymentMethod'],
                      })
                    }
                  >
                    <option value="Cash on Delivery">Cash on Delivery</option>
                    <option value="UPI on Delivery">UPI on Delivery</option>
                  </select>
                </label>

                <label>
                  Note for Salesperson (Optional)
                  <input
                    type="text"
                    placeholder="e.g. Urgent delivery or call before coming"
                    value={customer.notes}
                    onChange={(e) =>
                      setCustomer({ ...customer, notes: e.target.value })
                    }
                  />
                </label>

                <button type="submit" className="submit-order-btn">
                  Submit &amp; Send Order to Salesperson (₹{grandTotal})
                </button>
              </form>
            </>
          )}
        </div>
      </aside>
    </div>
  )
}
