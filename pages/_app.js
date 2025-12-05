import '../styles/globals.css'
import { SessionProvider } from 'next-auth/react'
import { CartProvider } from '../context/CartContext'
import Navbar from '../components/Navbar'

export default function App({ Component, pageProps: { session, ...pageProps } }) {
  return (
    <SessionProvider session={session}>
      <CartProvider>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1 container mx-auto px-4 py-8">
            <Component {...pageProps} />
          </main>
        </div>
      </CartProvider>
    </SessionProvider>
  )
}