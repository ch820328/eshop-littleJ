import { vi, describe, it, expect } from 'vitest'

// Move mocks to top of file
vi.mock('server-only', () => ({}))
vi.mock('next/cache', () => ({
  revalidatePath: vi.fn(),
}))

import { createOrder } from '../../app/actions/order'
import { db } from '../../lib/db'
import { Prisma } from '@prisma/client'

describe('createOrder Action', () => {
  const mockItems = [
    { productId: 'prod-1', quantity: 2, version: 1 }
  ]
  const mockAddress = { firstName: 'Sunny', lastName: 'J', address: '123 Sun Lane', phone: '0912345678' }
  const mockIdempotencyKey = 'key-123'

  it('creates an order successfully and decrements stock', async () => {
    // 1. Mock product data
    ;(db.product.findUnique as any).mockResolvedValue({
      id: 'prod-1',
      name: 'Test Product',
      originalPrice: new Prisma.Decimal(100),
      memberPrice: new Prisma.Decimal(90),
      currentStock: 10,
      version: 1
    })

    // 2. Mock atomic update success
    ;(db.product.updateMany as any).mockResolvedValue({ count: 1 })

    // 3. Mock order creation
    ;(db.order.create as any).mockResolvedValue({ id: 'order-1' })

    const result = await createOrder('user-1', mockItems, mockAddress as any, mockIdempotencyKey)

    expect(result.success).toBe(true)
    expect(db.product.updateMany).toHaveBeenCalledWith(expect.objectContaining({
      where: { id: 'prod-1', version: 1 }
    }))
  })

  it('prevents over-selling with optimistic locking (version mismatch)', async () => {
    ;(db.product.findUnique as any).mockResolvedValue({
      id: 'prod-1',
      name: 'Test Product',
      currentStock: 10,
      version: 1
    })

    // Simulate that someone else updated the product first (count: 0)
    ;(db.product.updateMany as any).mockResolvedValue({ count: 0 })

    const result = await createOrder('user-1', mockItems, mockAddress as any, mockIdempotencyKey)

    expect(result.success).toBe(false)
    expect(result.error).toContain('Inventory changed')
  })

  it('handles idempotency by returning existing order', async () => {
    // Mock that the order already exists
    ;(db.order.findUnique as any).mockResolvedValue({ id: 'existing-order-1' })

    const result = await createOrder('user-1', mockItems, mockAddress as any, mockIdempotencyKey)

    expect(result.success).toBe(true)
    expect(result.order.id).toBe('existing-order-1')
    expect(db.product.updateMany).not.toHaveBeenCalled()
  })

  it('fails if stock is insufficient', async () => {
    ;(db.product.findUnique as any).mockResolvedValue({
      id: 'prod-1',
      name: 'Test Product',
      currentStock: 1, // Only 1 left
      version: 1
    })

    const result = await createOrder('user-1', mockItems, mockAddress as any, mockIdempotencyKey)

    expect(result.success).toBe(false)
    expect(result.error).toContain('out of stock')
  })
})

describe('Order Management Logic', () => {
  it('updates order status correctly', async () => {
    const { updateOrderStatus } = await import('../../app/actions/order')
    ;(db.order.update as any).mockResolvedValue({ id: 'order-1', status: 'SHIPPED' })

    const result = await updateOrderStatus('order-1', 'SHIPPED')

    expect(result.success).toBe(true)
    expect(db.order.update).toHaveBeenCalledWith({
      where: { id: 'order-1' },
      data: { status: 'SHIPPED' }
    })
  })

  it('calculates admin stats accurately', async () => {
    const { getAdminStats } = await import('../../app/actions/order')
    
    ;(db.order.count as any).mockResolvedValueOnce(10) // total
    ;(db.order.count as any).mockResolvedValueOnce(3)  // pending
    ;(db.product.count as any).mockResolvedValue(50)
    ;(db.product.findMany as any).mockResolvedValue([{ name: 'Empty Prod', sku: 'SKU-0' }])
    ;(db.order.findMany as any).mockResolvedValue([
      { finalAmount: new Prisma.Decimal(100) },
      { finalAmount: new Prisma.Decimal(250) }
    ])

    const stats = await getAdminStats()

    expect(stats.revenue).toBe(350)
    expect(stats.totalOrders).toBe(10)
    expect(stats.pendingPayments).toBe(3)
    expect(stats.outOfStock).toHaveLength(1)
  })

  it('retrieves a single order with full details', async () => {
    const { getOrder } = await import('../../app/actions/order')
    const mockOrder = { id: 'order-1', orderItems: [] }
    ;(db.order.findUnique as any).mockResolvedValue(mockOrder)

    const order = await getOrder('order-1')

    expect(order.id).toBe('order-1')
    expect(db.order.findUnique).toHaveBeenCalledWith(expect.objectContaining({
      where: { id: 'order-1' },
      include: expect.any(Object)
    }))
  })
})
