// src/hooks/useFetchProducts.js
// Always loads local data first so products ALWAYS show.

import { useState, useEffect } from 'react'
import { PRODUCTS } from '../data/products'

export function useFetchProducts() {
  // ✅ Start with local data — products show instantly on page load
  const [products, setProducts] = useState(PRODUCTS)
  const [loading,  setLoading]  = useState(false)
  const [error,    setError]    = useState(null)

  useEffect(() => {
    // Try to get fresh data from API in the background
    const controller = new AbortController()

    async function tryFetch() {
      try {
        setLoading(true)
        const res = await fetch('https://fakestoreapi.com/products', {
          signal: controller.signal,
        })
        if (!res.ok) throw new Error('API down')
        const data = await res.json()
        if (Array.isArray(data) && data.length > 0) {
          setProducts(data.map(p => ({
            id:            p.id,
            name:          p.title,
            price:         parseFloat(p.price.toFixed(2)),
            originalPrice: parseFloat((p.price * 1.3).toFixed(2)),
            rating:        p.rating?.rate  ?? 4.0,
            reviews:       p.rating?.count ?? 100,
            category:      mapCat(p.category),
            image:         p.image,
            badge:         p.rating?.rate >= 4.5 ? 'Top Rated' : null,
            inStock:       true,
            description:   p.description,
          })))
        }
      } catch (e) {
        if (e.name === 'AbortError') return
        // API failed — local data is already showing, nothing to do
        setProducts(PRODUCTS)
        setError(null)
      } finally {
        setLoading(false)
      }
    }

    tryFetch()
    return () => controller.abort()
  }, [])

  return { products, loading, error }
}

function mapCat(c) {
  const m = {
    'electronics':      'Electronics',
    "men's clothing":   'Fashion',
    "women's clothing": 'Fashion',
    'jewelery':         'Beauty',
  }
  return m[c] ?? 'Electronics'
}
