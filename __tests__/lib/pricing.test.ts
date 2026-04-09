import { describe, it, expect } from 'vitest'
import { calculateFinalPrice } from '@/lib/pricing'
import { Prisma } from '@prisma/client'

describe('calculateFinalPrice', () => {
  const originalPrice = new Prisma.Decimal(100)
  const memberPrice = new Prisma.Decimal(90)

  it('calculates standard price correctly', () => {
    const price = calculateFinalPrice(originalPrice, memberPrice, 'Standard')
    expect(price).toBe(90)
  })

  it('calculates silver discount correctly (5% off)', () => {
    const price = calculateFinalPrice(originalPrice, memberPrice, 'Silver')
    expect(price).toBe(85.5) // 90 * 0.95
  })

  it('calculates gold discount correctly (10% off)', () => {
    const price = calculateFinalPrice(originalPrice, memberPrice, 'Gold')
    expect(price).toBe(81) // 90 * 0.9
  })

  it('calculates diamond discount correctly (15% off)', () => {
    const price = calculateFinalPrice(originalPrice, memberPrice, 'Diamond')
    expect(price).toBe(76.5) // 90 * 0.85
  })

  it('calculates with customizations correctly', () => {
    const customizations = [
      { type: 'engraving', price: 50 },
      { type: 'gift_box', price: 20 }
    ]
    const price = calculateFinalPrice(originalPrice, memberPrice, 'Standard', customizations)
    expect(price).toBe(160) // 90 + 50 + 20
  })

  it('handles zero member price by falling back to original price', () => {
    const price = calculateFinalPrice(originalPrice, new Prisma.Decimal(0), 'Standard')
    expect(price).toBe(100)
  })

  it('rounds to 2 decimal places', () => {
    // 90 * 0.95 = 85.5
    // Add 10.333
    const customizations = [{ type: 'fee', price: 10.333 }]
    const price = calculateFinalPrice(originalPrice, memberPrice, 'Silver', customizations)
    expect(price).toBe(95.83) // 85.5 + 10.333 = 95.833 -> 95.83
  })
})
