import Link from 'next/link'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden">
      <img src={product.image} alt={product.title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="text-lg font-semibold">{product.title}</h3>
        <p className="text-sm text-gray-500">{product.short}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="font-bold">${product.price.toFixed(2)}</span>
          <div className="flex gap-2">
            <Link href={`/product/${product.id}`} className="px-3 py-1 border rounded-full text-sm">Ver</Link>
            <button onClick={() => addToCart(product)} className="px-3 py-1 bg-indigo-600 text-white rounded-full text-sm">Agregar</button>
          </div>
        </div>
      </div>
    </div>
  )
}