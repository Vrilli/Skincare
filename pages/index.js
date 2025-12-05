import useSWR from 'swr'
import ProductCard from '../components/ProductCard'

const fetcher = (url) => fetch(url).then(r => r.json())

export default function Home() {
  const { data: products } = useSWR('/api/products', fetcher)

  return (
    <div>
      <header className="mb-8">
        <h1 className="text-4xl font-bold">Skincare Studio</h1>
        <p className="text-gray-600">Productos naturales y efectivos</p>
        <h3>Hecho por: Jhonatan Caicedo</h3>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products?.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </section>
    </div>
  )
}