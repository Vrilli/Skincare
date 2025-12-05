import { useRouter } from 'next/router'
import { useCart } from '../../context/CartContext'
import products from '../../data/products.json'
import Link from 'next/link'
import { useState } from 'react'
import { useSession } from 'next-auth/react'

export default function ProductPage() {
  const router = useRouter()
  const { id } = router.query
  const product = products.find(p => p.id === id)
  const { addToCart } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [showSuccess, setShowSuccess] = useState(false)
  const { data: session, status } = useSession()

  if (status === 'loading') {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Cargando...</p>
        </div>
      </div>
    )
  }

  if (!session) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center max-w-md px-4">
          <div className="text-6xl mb-6">🔒</div>
          <h2 className="text-3xl font-bold text-slate-800 mb-4">Acceso Restringido</h2>
          <p className="text-slate-600 mb-8">
            Debes iniciar sesión para ver los detalles de este producto
          </p>
          <Link 
            href="/auth/signin" 
            className="inline-block px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition shadow-sm"
          >
            Iniciar Sesión
          </Link>
        </div>
      </div>
    )
  }

  if (!product) return (
    <div className="text-center py-20">
      <h2 className="text-2xl font-bold text-slate-800 mb-4">Producto no encontrado</h2>
      <Link href="/" className="text-blue-600 hover:text-blue-700">Volver a la tienda</Link>
    </div>
  )

  return (
    <div>
      <Link href="/" className="text-blue-600 hover:text-blue-700 mb-6 inline-flex items-center gap-2 font-medium">
        ← Volver a la tienda
      </Link>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="relative bg-slate-100">
          <img 
            src={product.image} 
            alt={product.title} 
            className="w-full h-full object-cover" 
          />
        </div>
        
        <div className="p-8">
          <h1 className="text-4xl font-bold text-slate-800 mb-4">{product.title}</h1>
          <p className="text-slate-600 text-lg mb-6">{product.short}</p>
          
          <div className="bg-blue-50 rounded-xl p-4 mb-6 border border-blue-100">
            <div className="text-3xl font-bold text-blue-600">${product.price.toFixed(2)}</div>
          </div>

          <div className="mb-6">
            <h3 className="text-xl font-semibold mb-3 text-slate-800">Descripción</h3>
            <p className="text-slate-700 leading-relaxed">{product.description}</p>
          </div>

          {product.specs && (
            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-3 text-slate-800">Especificaciones</h3>
              <div className="flex flex-wrap gap-2">
                {product.specs.map((spec, i) => (
                  <span key={i} className="bg-slate-100 text-slate-700 px-3 py-1 rounded-lg text-sm border border-slate-200">
                    {spec}
                  </span>
                ))}
              </div>
            </div>
          )}

          {product.features && (
            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-3 text-slate-800">Características</h3>
              <ul className="space-y-2">
                {product.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-slate-700">
                    <span className="text-blue-600 mr-2">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Selector de Cantidad */}
          <div className="mb-6 bg-slate-50 rounded-xl p-4 border border-slate-200">
            <label className="block text-sm font-semibold text-slate-700 mb-3">
              Cantidad
            </label>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-12 h-12 bg-white border-2 border-slate-300 text-slate-700 rounded-lg font-bold text-xl hover:bg-slate-100 hover:border-blue-500 transition active:scale-95"
              >
                −
              </button>
              <input
                type="number"
                min="1"
                max="99"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Math.min(99, parseInt(e.target.value) || 1)))}
                className="w-20 h-12 text-center text-xl font-bold border-2 border-slate-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
              />
              <button
                onClick={() => setQuantity(Math.min(99, quantity + 1))}
                className="w-12 h-12 bg-white border-2 border-slate-300 text-slate-700 rounded-lg font-bold text-xl hover:bg-slate-100 hover:border-blue-500 transition active:scale-95"
              >
                +
              </button>
              <div className="ml-auto text-right">
                <div className="text-sm text-slate-600">Subtotal</div>
                <div className="text-2xl font-bold text-blue-600">
                  ${(product.price * quantity).toFixed(2)}
                </div>
              </div>
            </div>
          </div>

          {/* Mensaje de éxito */}
          {showSuccess && (
            <div className="mb-4 bg-green-50 border-2 border-green-500 text-green-700 px-4 py-3 rounded-lg flex items-center gap-2 animate-pulse">
              <span className="text-xl">✓</span>
              <span className="font-semibold">¡{quantity} {quantity === 1 ? 'producto agregado' : 'productos agregados'} al carrito!</span>
            </div>
          )}

          {/* Botón Agregar al Carrito */}
          <button 
            onClick={() => {
              for (let i = 0; i < quantity; i++) {
                addToCart(product)
              }
              setShowSuccess(true)
              setTimeout(() => setShowSuccess(false), 3000)
            }} 
            className="w-full px-6 py-4 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700 transition shadow-sm active:scale-95 flex items-center justify-center gap-2"
          >
            <span className="text-2xl">🛒</span>
            <span>Agregar {quantity > 1 ? `${quantity} unidades` : ''} al Carrito</span>
          </button>

          {/* Botón Ver Carrito */}
          <Link
            href="/cart"
            className="mt-3 block w-full px-6 py-3 border-2 border-slate-300 text-slate-700 rounded-lg text-base font-semibold hover:bg-slate-50 hover:border-blue-500 hover:text-blue-600 transition text-center"
          >
            Ver Carrito
          </Link>
        </div>
      </div>
    </div>
  )
}
