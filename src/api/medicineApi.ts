import { API_CONFIG } from '../config'
import { STATIC_DOCTORS, type Doctor } from '../data/doctors'
import {
  MEDICINE_TYPE_IMAGES,
  STATIC_CATEGORIES,
  STATIC_MEDICINES,
  type Category,
  type Medicine,
} from '../data/medicines'

// Fetch all medicine categories (static now, real API later when API_CONFIG.useRealApi = true)
export async function getCategories(): Promise<Category[]> {
  if (!API_CONFIG.useRealApi) {
    return STATIC_CATEGORIES
  }

  const response = await fetch(API_CONFIG.categoriesApiUrl)
  if (!response.ok) {
    throw new Error('Could not load medicine categories from API.')
  }

  const data = (await response.json()) as Category[]
  return data
}

// Fetch all medicines with image, price, and available stockQty
export async function getMedicines(): Promise<Medicine[]> {
  if (!API_CONFIG.useRealApi) {
    return STATIC_MEDICINES
  }

  const response = await fetch(API_CONFIG.medicinesApiUrl)
  if (!response.ok) {
    throw new Error('Could not load medicines list from API.')
  }

  const data = (await response.json()) as Medicine[]

  // Make sure every API item has a safe image, price, and stockQty
  return data.map((item) => ({
    ...item,
    image: item.image || MEDICINE_TYPE_IMAGES[item.type] || '/images/tablet.jpg',
    mrp: Number(item.mrp ?? item.price ?? 0),
    price: Number(item.price ?? 0),
    stockQty: Number(item.stockQty ?? 0),
  }))
}

// Fetch all doctors for the Consult Doctors section (static now, API later)
export async function getDoctors(): Promise<Doctor[]> {
  if (!API_CONFIG.useRealApi) {
    return STATIC_DOCTORS
  }

  const response = await fetch(API_CONFIG.doctorsApiUrl)
  if (!response.ok) {
    throw new Error('Could not load doctors list from API.')
  }

  const data = (await response.json()) as Doctor[]

  // Make sure every API doctor item has safe schedule fields
  return data.map((doc) => ({
    ...doc,
    availableMonth: doc.availableMonth || 'Current Month',
    availableDate: doc.availableDate || 'Check with clinic',
    availableDays: doc.availableDays || 'Mon - Sat',
  }))
}
