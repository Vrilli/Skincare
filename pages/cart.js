import { useCart } from '../context/CartContext'
import { useState } from 'react'
import Link from 'next/link'
import { useSession } from 'next-auth/react'

export default function CartPage() {
  const { items, updateQty, removeFromCart, total, clearCart } = useCart()
  const [loading, setLoading] = useState(false)
  const [showPaymentSuccess, setShowPaymentSuccess] = useState(false)
  const [orderNumber, setOrderNumber] = useState('')
  const { data: session, status } = useSession()

  async function checkout() {
    setLoading(true)
    
    // Simular procesamiento de pago
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Generar número de orden
    const orderNum = 'TECH-' + Date.now().toString().slice(-8)
    setOrderNumber(orderNum)
    
    setLoading(false)
    setShowPaymentSuccess(true)
    
    // Limpiar carrito después de 5 segundos
    setTimeout(() => {
      clearCart()
    }, 5000)
  }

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
            Debes iniciar sesión para acceder a tu carrito de compras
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

  // Modal de Pago Exitoso
  if (showPaymentSuccess) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 text-center animate-bounce-in">
          <div className="mb-6">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-12 h-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-slate-800 mb-2">¡Pago Exitoso!</h2>
            <p className="text-slate-600 mb-4">Tu pedido ha sido procesado correctamente</p>
          </div>

          <div className="bg-blue-50 rounded-xl p-4 mb-6 border border-blue-100">
            <div className="text-sm text-slate-600 mb-1">Número de Orden</div>
            <div className="text-2xl font-bold text-blue-600">{orderNumber}</div>
          </div>

          <div className="bg-green-50 rounded-xl p-4 mb-6 border border-green-100">
            <div className="text-sm text-slate-600 mb-1">Total Pagado</div>
            <div className="text-3xl font-bold text-green-600">${total.toFixed(2)}</div>
          </div>

          <div className="space-y-2 mb-6 text-left bg-slate-50 rounded-xl p-4 border border-slate-200">
            <div className="flex items-center gap-2 text-sm text-slate-700">
              <span className="text-green-500">✓</span>
              <span>Confirmación enviada a tu email</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-700">
              <span className="text-green-500">✓</span>
              <span>Envío estimado: 3-5 días hábiles</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-700">
              <span className="text-green-500">✓</span>
              <span>Recibirás tracking de tu pedido</span>
            </div>
          </div>

          <Link
            href="/"
            className="block w-full px-6 py-4 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition shadow-sm"
          >
            Seguir Comprando
          </Link>
          
          <p className="text-xs text-slate-500 mt-4">
            El carrito se vaciará automáticamente en unos segundos...
          </p>
        </div>
      </div>
    )
  }

  if (items.length === 0) return (
    <div className="text-center py-20">
      <div className="text-6xl mb-4">🛒</div>
      <h2 className="text-2xl font-bold text-slate-800 mb-2">Tu carrito está vacío</h2>
      <p className="text-slate-600 mb-6">¡Descubre nuestros productos tecnológicos!</p>
      <Link href="/" className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition inline-block shadow-sm">
        Ir a la tienda
      </Link>
    </div>
  )

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 text-slate-800">🛒 Tu Carrito</h2>
      <div className="space-y-4">
        {items.map(i => (
          <div key={i.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4 flex-1">
              <img src={i.image} className="w-24 h-24 object-cover rounded-lg bg-slate-100" />
              <div>
                <div className="font-bold text-lg text-slate-800">{i.title}</div>
                <div className="text-blue-600 font-semibold">${i.price.toFixed(2)}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <label className="text-sm text-slate-600">Cantidad:</label>
                <input 
                  type="number" 
                  value={i.qty} 
                  onChange={(e) => updateQty(i.id, Math.max(1, +e.target.value))} 
                  className="w-20 p-2 border-2 border-slate-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200" 
                />
              </div>
              <button 
                onClick={() => removeFromCart(i.id)} 
                className="px-4 py-2 bg-rose-500 text-white rounded-lg hover:bg-rose-600 transition font-semibold"
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-2xl border border-blue-100">
        <div className="flex justify-between items-center mb-4">
          <span className="text-2xl font-bold text-slate-800">Total:</span>
          <span className="text-3xl font-bold text-blue-600">${total.toFixed(2)}</span>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <button 
            disabled={loading} 
            onClick={checkout} 
            className="flex-1 px-6 py-4 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition disabled:opacity-50 text-lg shadow-sm active:scale-95 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Procesando Pago...</span>
              </>
            ) : (
              <>
                <span>💳</span>
                <span>Proceder al Pago</span>
              </>
            )}
          </button>
          <button 
            onClick={clearCart}
            disabled={loading}
            className="px-6 py-4 bg-slate-200 text-slate-700 rounded-lg font-semibold hover:bg-slate-300 transition disabled:opacity-50"
          >
            Vaciar carrito
          </button>
        </div>
      </div>
    </div>
  )
}
