'use client'

import React, { createContext, useContext, useState, useCallback, useRef, ReactNode } from 'react'
import { CafeMenuItem, cafeMenuItems } from '@/app/components/site/cafe/cafe-menu-data'

export interface CartItem extends CafeMenuItem {
  quantity: number
}

interface CartContextType {
  items: CartItem[]
  addItem: (item: CafeMenuItem) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  totalItems: number
  subtotal: number
  recentlyAddedId: string | null
  suggestions: CafeMenuItem[]
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null)
  const [suggestions, setSuggestions] = useState<CafeMenuItem[]>([])
  const itemsRef = useRef<CartItem[]>([])

  const addItem = useCallback((item: CafeMenuItem) => {
    const existing = itemsRef.current.find((i) => i.id === item.id)

    if (existing) {
      // Item already in cart — increment quantity without changing suggestions
      const nextItems = itemsRef.current.map((i) =>
        i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
      )
      itemsRef.current = nextItems
      setItems(nextItems)
      return
    }

    // New item — prepend to cart and compute fresh pairing suggestions cleanly outside state updater
    const nextItems: CartItem[] = [{ ...item, quantity: 1 }, ...itemsRef.current]
    itemsRef.current = nextItems
    setItems(nextItems)
    setRecentlyAddedId(item.id)

    const existingIds = new Set(nextItems.map((i) => i.id))
    const pool = cafeMenuItems.filter((i) => !existingIds.has(i.id))
    const source = pool.length >= 2 ? pool : cafeMenuItems.filter((i) => i.id !== item.id)
    const shuffled = [...source].sort(() => Math.random() - 0.5).slice(0, 2)
    setSuggestions(shuffled)
  }, [])

  const removeItem = useCallback(
    (id: string) => {
      const nextItems = itemsRef.current.filter((item) => item.id !== id)
      itemsRef.current = nextItems
      setItems(nextItems)
      if (id === recentlyAddedId) {
        setRecentlyAddedId(null)
        setSuggestions([])
      }
    },
    [recentlyAddedId]
  )

  const updateQuantity = useCallback(
    (id: string, quantity: number) => {
      if (quantity <= 0) {
        removeItem(id)
        return
      }
      const nextItems = itemsRef.current.map((item) =>
        item.id === id ? { ...item, quantity } : item
      )
      itemsRef.current = nextItems
      setItems(nextItems)
    },
    [removeItem]
  )

  const clearCart = useCallback(() => {
    itemsRef.current = []
    setItems([])
    setRecentlyAddedId(null)
    setSuggestions([])
  }, [])

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
        recentlyAddedId,
        suggestions,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within CartProvider')
  return context
}