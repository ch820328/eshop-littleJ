import { describe, it, expect } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { CartProvider, useCart } from '@/components/cart/CartContext'
import { ReactNode } from 'react'

const wrapper = ({ children }: { children: ReactNode }) => (
  <CartProvider>{children}</CartProvider>
)

describe('CartContext & useCart', () => {
  it('starts with an empty cart', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    expect(result.current.items).toEqual([])
    expect(result.current.total).toBe(0)
  })

  it('adds items correctly', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    
    act(() => {
      result.current.addItem({
        id: '1',
        name: 'Sun Spoon',
        price: 100,
        quantity: 1
      })
    })

    expect(result.current.items.length).toBe(1)
    expect(result.current.total).toBe(100)
  })

  it('increments quantity for existing items', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    
    act(() => {
      result.current.addItem({ id: '1', name: 'Sun', price: 100, quantity: 1 })
      result.current.addItem({ id: '1', name: 'Sun', price: 100, quantity: 2 })
    })

    expect(result.current.items[0].quantity).toBe(3)
    expect(result.current.total).toBe(300)
  })

  it('removes items correctly', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    
    act(() => {
      result.current.addItem({ id: '1', name: 'Sun', price: 100, quantity: 1 })
      result.current.removeItem('1')
    })

    expect(result.current.items).toEqual([])
    expect(result.current.total).toBe(0)
  })

  it('clears the cart', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    
    act(() => {
      result.current.addItem({ id: '1', name: 'Sun', price: 100, quantity: 1 })
      result.current.clearCart()
    })

    expect(result.current.items).toEqual([])
  })
})
