import { useState } from 'react'
import { SHOP_CONFIG } from '../config'
import type { Doctor } from '../data/doctors'

interface DoctorsSectionProps {
  doctors: Doctor[]
  loading: boolean
  onBackToShop: () => void
}

export function DoctorsSection({
  doctors,
  loading,
  onBackToShop,
}: DoctorsSectionProps) {
  const [selectedSpecialty, setSelectedSpecialty] = useState('All')
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null)
  const [patientName, setPatientName] = useState('')
  const [patientPhone, setPatientPhone] = useState('')
  const [preferredSlot, setPreferredSlot] = useState('Morning (10 AM - 2 PM)')
  const [symptoms, setSymptoms] = useState('')
  const [formError, setFormError] = useState('')
  const [sentMessage, setSentMessage] = useState('')
  const [copied, setCopied] = useState(false)

  const specialties = [
    'All',
    ...Array.from(new Set(doctors.map((doctor) => doctor.specialty))),
  ]

  const filteredDoctors =
    selectedSpecialty === 'All'
      ? doctors
      : doctors.filter((doctor) => doctor.specialty === selectedSpecialty)

  function openBookingModal(doctor: Doctor) {
    setSelectedDoctor(doctor)
    setFormError('')
    setSentMessage('')
    setCopied(false)
  }

  function closeBookingModal() {
    setSelectedDoctor(null)
    setFormError('')
    setSentMessage('')
    setCopied(false)
  }

  function handleBookingSubmit(event: React.FormEvent) {
    event.preventDefault()
    if (!selectedDoctor) return

    if (!patientName.trim()) {
      setFormError('Please enter patient name.')
      return
    }
    const cleanPhone = patientPhone.replace(/\D/g, '')
    if (cleanPhone.length < 10) {
      setFormError('Please enter a valid 10-digit mobile number.')
      return
    }
    if (!symptoms.trim()) {
      setFormError('Please describe the health issue briefly.')
      return
    }

    setFormError('')

    const messageText = [
      `*DOCTOR CONSULTATION REQUEST - ${SHOP_CONFIG.shopName}*`,
      ``,
      `*Doctor:* ${selectedDoctor.name} (${selectedDoctor.specialty})`,
      `*Clinic:* ${selectedDoctor.clinic}`,
      `*Available:* ${selectedDoctor.availableMonth} | ${selectedDoctor.availableDate} (${selectedDoctor.availableDays})`,
      `*Consultation Fee:* ₹${selectedDoctor.fee}`,
      ``,
      `*Patient Name:* ${patientName.trim()}`,
      `*Mobile:* ${patientPhone.trim()}`,
      `*Preferred Slot:* ${preferredSlot}`,
      `*Health Issue:* ${symptoms.trim()}`,
    ].join('\n')

    setSentMessage(messageText)

    const whatsappUrl = `https://wa.me/${SHOP_CONFIG.salespersonWhatsapp}?text=${encodeURIComponent(
      messageText
    )}`
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  async function handleCopyBooking() {
    if (!sentMessage) return
    try {
      await navigator.clipboard.writeText(sentMessage)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section className="doctors-section" aria-label="Consult Doctors">
      <div className="container">
        <div className="doctors-header-banner">
          <div>
            <span className="hero-pill">🩺 Verified Specialists</span>
            <h1>Consult Experienced Doctors</h1>
            <p>
              Choose a doctor below and send your appointment request directly
              to {SHOP_CONFIG.shopName} desk.
            </p>
          </div>
          <button
            type="button"
            className="btn-secondary"
            onClick={onBackToShop}
          >
            ← Back to Medicines
          </button>
        </div>

        {/* Specialty filter chips */}
        <div className="specialty-bar">
          {specialties.map((specialty) => (
            <button
              key={specialty}
              type="button"
              className={`specialty-chip ${
                selectedSpecialty === specialty ? 'active' : ''
              }`}
              onClick={() => setSelectedSpecialty(specialty)}
            >
              {specialty}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="empty-products">
            <p>Loading doctors list...</p>
          </div>
        ) : (
          <div className="doctors-grid">
            {filteredDoctors.map((doctor) => (
              <article key={doctor.id} className="doctor-card">
                <div className="doctor-card-top">
                  <div
                    className="doctor-avatar"
                    style={{ backgroundColor: doctor.avatarBg }}
                    aria-hidden="true"
                  >
                    👨‍⚕️
                  </div>
                  <div className="doctor-title-block">
                    <span
                      className={`availability-pill ${
                        doctor.availableToday ? 'online' : 'later'
                      }`}
                    >
                      {doctor.availableToday
                        ? '● Available Today'
                        : 'By Appointment'}
                    </span>
                    <h3>{doctor.name}</h3>
                    <div className="doctor-specialty">{doctor.specialty}</div>
                  </div>
                </div>

                <div className="doctor-details">
                  <div>🎓 {doctor.qualification}</div>
                  <div>💼 {doctor.experienceYears} years experience</div>
                  <div>🏥 {doctor.clinic}</div>
                  <div>🕒 {doctor.timings}</div>
                  <div>🗣️ {doctor.languages}</div>
                  <div>📅 {doctor.availableMonth}</div>
                  <div>🗓️ {doctor.availableDate}</div>
                  <div>📆 {doctor.availableDays}</div>
                </div>

                <div className="doctor-footer">
                  <div>
                    <div className="fee-label">Consultation Fee</div>
                    <div className="fee-amount">₹{doctor.fee}</div>
                  </div>
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => openBookingModal(doctor)}
                  >
                    Consult Now
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Simple booking modal */}
      {selectedDoctor && (
        <div className="modal-backdrop" onClick={closeBookingModal}>
          <div
            className="booking-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={`Book consultation with ${selectedDoctor.name}`}
          >
            <div className="drawer-header">
              <div>
                <h2>Consult {selectedDoctor.name}</h2>
                <p>
                  {selectedDoctor.specialty} • Fee ₹{selectedDoctor.fee}
                </p>
              </div>
              <button
                type="button"
                className="drawer-close-btn"
                onClick={closeBookingModal}
                aria-label="Close booking dialog"
              >
                ✕
              </button>
            </div>

            <div className="booking-modal-body">
              {sentMessage ? (
                <div className="order-success-box">
                  <div className="success-icon">✅</div>
                  <h3>Appointment Request Ready!</h3>
                  <p>
                    Send this request to {SHOP_CONFIG.shopName} desk for quick
                    confirmation.
                  </p>
                  <div className="message-preview-box">
                    <pre>{sentMessage}</pre>
                  </div>
                  <div className="success-actions">
                    <a
                      className="btn-whatsapp"
                      href={`https://wa.me/${SHOP_CONFIG.salespersonWhatsapp}?text=${encodeURIComponent(
                        sentMessage
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      💬 Send on WhatsApp
                    </a>
                    <button
                      type="button"
                      className="btn-copy"
                      onClick={handleCopyBooking}
                    >
                      {copied ? '✓ Copied!' : '📋 Copy Details'}
                    </button>
                    <button
                      type="button"
                      className="btn-new-order"
                      onClick={closeBookingModal}
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form className="customer-form" onSubmit={handleBookingSubmit}>
                  {formError && <div className="form-error">{formError}</div>}

                  <label>
                    Patient Name *
                    <input
                      type="text"
                      placeholder="e.g. Amit Sahoo"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                    />
                  </label>

                  <label>
                    Mobile Number *
                    <input
                      type="tel"
                      placeholder="e.g. 9876543210"
                      value={patientPhone}
                      onChange={(e) => setPatientPhone(e.target.value)}
                    />
                  </label>

                  <label>
                    Preferred Time Slot
                    <select
                      value={preferredSlot}
                      onChange={(e) => setPreferredSlot(e.target.value)}
                    >
                      <option value="Morning (10 AM - 2 PM)">
                        Morning (10 AM - 2 PM)
                      </option>
                      <option value="Afternoon (2 PM - 5 PM)">
                        Afternoon (2 PM - 5 PM)
                      </option>
                      <option value="Evening (5 PM - 9 PM)">
                        Evening (5 PM - 9 PM)
                      </option>
                    </select>
                  </label>

                  <label>
                    Health Issue / Symptoms *
                    <textarea
                      rows={3}
                      placeholder="e.g. Fever and cough since 2 days..."
                      value={symptoms}
                      onChange={(e) => setSymptoms(e.target.value)}
                    />
                  </label>

                  <button type="submit" className="submit-order-btn">
                    Send Consultation Request (₹{selectedDoctor.fee})
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
