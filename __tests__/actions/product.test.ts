import { vi, describe, it, expect } from 'vitest'

// Mock dependencies
vi.mock('server-only', () => ({}))
vi.mock('next/cache', () => ({
  revalidatePath: vi.fn(),
}))
vi.mock('fs/promises', () => {
  const mocks = { unlink: vi.fn().mockResolvedValue(undefined) }
  return { ...mocks, default: mocks }
})
vi.mock('@/lib/upload', () => ({
  uploadAndResizeProductImage: vi.fn().mockResolvedValue('/uploads/test.webp'),
}))

import { createProduct, getProducts, updateProduct, deleteProduct } from '../../app/actions/product'
import { db } from '../../lib/db'
import { redis } from '../../lib/redis'

describe('Product Action Logic', () => {
  it('fetches products with Redis caching (Cache Miss then Hit)', async () => {
    const mockProducts = [{ id: '1', name: 'P1' }]
    ;(redis.get as any).mockResolvedValueOnce(null) // First call miss
    ;(db.product.findMany as any).mockResolvedValue(mockProducts)

    const products = await getProducts()
    expect(products).toHaveLength(1)
    expect(redis.set).toHaveBeenCalled()

    // Second call hit
    ;(redis.get as any).mockResolvedValue(JSON.stringify(mockProducts))
    const cachedProducts = await getProducts()
    expect(cachedProducts).toHaveLength(1)
    expect(db.product.findMany).toHaveBeenCalledTimes(1) // Only called once during miss
  })

  it('creates a product and clears cache', async () => {
    const formData = new FormData()
    formData.append('name', 'New Product')
    formData.append('sku', 'SKU-NEW')
    formData.append('originalPrice', '100')
    formData.append('memberPrice', '90')
    formData.append('currentStock', '10')

    const result = await createProduct({}, formData)

    expect(result.success).toBe(true)
    expect(db.product.create).toHaveBeenCalled()
    expect(redis.del).toHaveBeenCalledWith('products:all')
  })

  it('updates a product and clears specific cache', async () => {
    const formData = new FormData()
    formData.append('name', 'Updated Name')
    ;(db.product.findUnique as any).mockResolvedValue({ id: 'p1', imageUrl: '/old.jpg' })

    const result = await updateProduct('p1', {}, formData)

    expect(result.success).toBe(true)
    expect(redis.del).toHaveBeenCalledWith('product:p1')
  })

  it('deletes a product and unlinks image', async () => {
    ;(db.product.findUnique as any).mockResolvedValue({ id: 'p1', imageUrl: '/uploads/p1.webp' })
    
    const result = await deleteProduct('p1')

    expect(result.success).toBe(true)
    expect(db.product.delete).toHaveBeenCalled()
    expect(redis.del).toHaveBeenCalled()
  })
})
