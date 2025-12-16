const BASE_URL = 'https://dummyjson.com/products'

export async function getProducts(){
const res = await fetch(`${BASE_URL}?limit=20`)
  if (!res.ok) {
    throw new Error('Failed to fetch products')
  }
  const data = await res.json()
  return data.products
}

export async function searchProducts(query) {
  const res = await fetch(`${BASE_URL}/search?q=${encodeURIComponent(query)}`)
  if (!res.ok) {
    throw new Error('Failed to search products')
  }
  const data = await res.json()
  return data.products
}